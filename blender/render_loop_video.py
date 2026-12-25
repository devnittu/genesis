import bpy, os

scene = bpy.context.scene
cols = {c.name: c for c in bpy.data.collections}

# Force reload sign textures
sign_dir = r"c:\Users\itinn\Desktop\genesis-v3\blender\cc0_textures\signs"
for img in bpy.data.images:
    for i in range(8):
        if f"sign_v_{i}" in img.name or f"sign_v_{i}" in img.filepath:
            img.filepath = os.path.join(sign_dir, f"sign_v_{i}.png")
            img.reload()
    for i in range(4):
        if f"sign_h_{i}" in img.name or f"sign_h_{i}" in img.filepath:
            img.filepath = os.path.join(sign_dir, f"sign_h_{i}.png")
            img.reload()

scene.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'OPTIX'
prefs.refresh_devices()
for d in prefs.devices:
    d.use = (d.type == 'OPTIX')
scene.cycles.device = 'GPU'
scene.cycles.use_denoising = True
scene.cycles.denoiser = 'OPTIX'
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = 0.06
scene.cycles.samples = 12
scene.cycles.max_bounces = 4
scene.cycles.diffuse_bounces = 2
scene.cycles.glossy_bounces = 2
scene.cycles.transmission_bounces = 3
scene.render.use_persistent_data = True

scene.camera = bpy.data.objects.get("Cam_Walk40m")
scene.render.resolution_x = 1920
scene.render.resolution_y = 1080
scene.render.resolution_percentage = 100
scene.render.fps = 30
scene.render.image_settings.file_format = 'JPEG'
scene.render.image_settings.quality = 92

out_dir = r"c:\Users\itinn\Desktop\genesis-v3\blender\renders\loop_frames"
os.makedirs(out_dir, exist_ok=True)

def get_or_create_day_world():
    w = bpy.data.worlds.get("Akihabara_40m_Day")
    if not w:
        w = bpy.data.worlds.new("Akihabara_40m_Day")
        w.use_nodes = True
        nt = w.node_tree
        nt.nodes.clear()
        w_out = nt.nodes.new('ShaderNodeOutputWorld')
        w_bg = nt.nodes.new('ShaderNodeBackground')
        w_sky = nt.nodes.new('ShaderNodeTexSky')
        w_sky.sky_type = 'MULTIPLE_SCATTERING'
        w_sky.sun_elevation = 0.733
        w_sky.sun_rotation = 0.611
        w_bg.inputs['Strength'].default_value = 0.18
        nt.links.new(w_sky.outputs['Color'], w_bg.inputs['Color'])
        nt.links.new(w_bg.outputs['Background'], w_out.inputs['Surface'])
    return w

def get_or_create_night_world():
    w = bpy.data.worlds.get("Akihabara_40m_RainyNight")
    if not w:
        w = bpy.data.worlds.new("Akihabara_40m_RainyNight")
        w.use_nodes = True
        nt = w.node_tree
        nt.nodes.clear()
        w_out = nt.nodes.new('ShaderNodeOutputWorld')
        w_bg = nt.nodes.new('ShaderNodeBackground')
        w_bg.inputs['Color'].default_value = (0.015, 0.025, 0.065, 1.0)
        w_bg.inputs['Strength'].default_value = 0.45
        nt.links.new(w_bg.outputs['Background'], w_out.inputs['Surface'])
    return w

def set_street_mode(is_night):
    scene.world = get_or_create_night_world() if is_night else get_or_create_day_world()
    scene.view_settings.exposure = 0.0 if is_night else -0.35
    mat_a = bpy.data.materials.get("Mat_Asphalt")
    if mat_a and mat_a.use_nodes:
        wn = mat_a.node_tree.nodes.get("Wetness_Mix")
        if wn:
            wn.inputs['Factor'].default_value = 1.0 if is_night else 0.0
    for m in bpy.data.materials:
        if m.name.startswith("Mat_Sign") or m.name.startswith("Mat_Billboard"):
            bsdf = m.node_tree.nodes.get("Principled BSDF")
            if bsdf:
                bsdf.inputs["Emission Strength"].default_value = 2.6 if is_night else 0.12
    uw = bpy.data.materials.get("Mat_UpperWindow_Lit")
    if uw:
        uw.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 1.4 if is_night else 0.05
    for o in cols["06_Lighting_Cameras"].objects:
        if o.name.startswith("NL_"):
            o.hide_render = not is_night
            o.hide_viewport = not is_night

# Pass 1: Clear Day (0..449)
set_street_mode(False)
for f in range(0, 450):
    fp = os.path.join(out_dir, f"frame_{f:04d}.jpg")
    if not os.path.exists(fp):
        scene.frame_set(f)
        scene.render.filepath = fp
        bpy.ops.render.render(write_still=True)

# Pass 2: Rainy Neon Night (450..899)
set_street_mode(True)
for f in range(450, 900):
    fp = os.path.join(out_dir, f"frame_{f:04d}.jpg")
    if not os.path.exists(fp):
        scene.frame_set(f)
        scene.render.filepath = fp
        bpy.ops.render.render(write_still=True)

print("ALL 900 LOOP FRAMES COMPLETE")
