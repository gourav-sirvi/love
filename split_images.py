import os
from PIL import Image

def main():
    source_img_path = r"C:\Users\goura\.gemini\antigravity-ide\brain\c33bf157-997b-468b-bfd3-b16d00e37cb7\media__1783005752729.jpg"
    dest_dir = r"c:\Users\goura\love\assets\photos"
    
    # Ensure destination directory exists
    os.makedirs(dest_dir, exist_ok=True)
    
    print(f"Loading image from {source_img_path}")
    img = Image.open(source_img_path)
    width, height = img.size
    print(f"Image dimensions: {width}x{height}")
    
    half_w = width // 2
    half_h = height // 2
    
    # Define quadrants: (left, upper, right, lower)
    quadrants = [
        ("photo1.jpg", (0, 0, half_w, half_h)),
        ("photo2.jpg", (half_w, 0, width, half_h)),
        ("photo3.jpg", (0, half_h, half_w, height)),
        ("photo4.jpg", (half_w, half_h, width, height))
    ]
    
    for filename, box in quadrants:
        print(f"Cropping {filename} with box {box}")
        cropped = img.crop(box)
        cropped_path = os.path.join(dest_dir, filename)
        cropped.save(cropped_path, "JPEG", quality=95)
        print(f"Saved to {cropped_path}")
        
    print("All images cropped and saved successfully!")

if __name__ == "__main__":
    main()
