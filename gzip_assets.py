import os
import shutil
import gzip
from SCons.Script import Import

Import("env")

def compress_assets(env):
    print("GZIP: Starting frontend asset compression...")
    
    # Directories
    project_dir = env.subst("$PROJECT_DIR")
    data_dir = os.path.join(project_dir, "data")
    
    # Temporary build dir for compressed assets
    temp_dir = os.path.join(project_dir, ".pio", "compressed_data")
    
    if os.path.exists(temp_dir):
        shutil.rmtree(temp_dir)
    os.makedirs(temp_dir)

    # Extensions to compress
    compress_extensions = ['.html', '.css', '.js', '.json', '.svg']

    for root, dirs, files in os.walk(data_dir):
        # Determine relative path to recreate directory structure
        rel_path = os.path.relpath(root, data_dir)
        target_root = temp_dir if rel_path == "." else os.path.join(temp_dir, rel_path)
        
        if not os.path.exists(target_root):
            os.makedirs(target_root)

        for file in files:
            source_file = os.path.join(root, file)
            ext = os.path.splitext(file)[1].lower()
            
            # Compress Web Assets
            if ext in compress_extensions:
                target_file = os.path.join(target_root, file + ".gz")
                print(f"GZIP: Compressing {os.path.join(rel_path, file)} -> {file}.gz")
                with open(source_file, 'rb') as f_in:
                    with gzip.open(target_file, 'wb', compresslevel=9) as f_out:
                        shutil.copyfileobj(f_in, f_out)
            else:
                target_file = os.path.join(target_root, file)
                print(f"GZIP: Copying uncompressed {os.path.join(rel_path, file)}")
                shutil.copy2(source_file, target_file)

    # Override PlatformIO's data directory setting to point to the compressed temp folder
    env.Replace(PROJECT_DATA_DIR=temp_dir)
    print(f"GZIP: Configured filesystem image builder to use compressed folder: {temp_dir}")

compress_assets(env)
