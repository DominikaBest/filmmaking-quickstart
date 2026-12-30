"""Report the current Blender scene without changing it or saving any files."""
import bpy

scene = bpy.context.scene
active = bpy.context.view_layer.objects.active
report = [
    "Blender " + bpy.app.version_string,
    "Scene: " + scene.name,
    "Frame: " + str(scene.frame_current),
    "Active object: " + (active.name if active else "None"),
    "Objects: " + ", ".join(sorted(obj.name for obj in scene.objects)),
]
print("\n".join(report))
if not bpy.app.background:
    def draw(self, context):
        for line in report:
            self.layout.label(text=line)
    bpy.context.window_manager.popup_menu(draw, title="Blender scene check")
