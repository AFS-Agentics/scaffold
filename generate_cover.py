#!/usr/bin/env python3
"""
Generate a professional 1280x640 cover image for the 'scaffold' project.
Dark theme with geometric accents, project name, tagline, and footer.
"""

import math
import random
from PIL import Image, ImageDraw, ImageFont, ImageFilter

WIDTH = 1280
HEIGHT = 640

OUTPUT = "/Users/shahrukhyousafzai/.hermes/profiles/mahnoor/data/agents/asad/projects/scaffold/cover.png"

# Color palette - dark theme
BG_TOP = (13, 17, 35)       # Very dark navy
BG_BOTTOM = (8, 12, 25)     # Even darker
ACCENT_BLUE = (0, 155, 255)     # Bright blue
ACCENT_CYAN = (0, 230, 200)     # Cyan
ACCENT_PURPLE = (120, 80, 255)  # Purple
TEXT_MAIN = (230, 240, 255)    # Bright white-blue
TEXT_TAGLINE = (150, 170, 200)  # Muted blue-gray
TEXT_FOOTER = (100, 130, 180)   # Footer color
GRID_LINE = (30, 45, 80)        # Subtle grid
GLOW_COLOR = (0, 120, 255)      # Glow

def create_gradient(width, height, color1, color2):
    """Create a vertical gradient image."""
    base = Image.new('RGBA', (width, height), color1)
    for y in range(height):
        ratio = y / height
        r = int(color1[0] * (1 - ratio) + color2[0] * ratio)
        g = int(color1[1] * (1 - ratio) + color2[1] * ratio)
        b = int(color1[2] * (1 - ratio) + color2[2] * ratio)
        a = 255
        for x in range(width):
            base.putpixel((x, y), (r, g, b, a))
    return base

def draw_triangle(draw, center_x, center_y, size, color, rotation=0):
    """Draw an equilateral triangle."""
    half = size / 2
    height_tri = size * (3 ** 0.5) / 2
    points = [
        (center_x, center_y - height_tri * 2/3),
        (center_x - half, center_y + height_tri * 1/3),
        (center_x + half, center_y + height_tri * 1/3),
    ]
    if rotation:
        import math
        rad = math.radians(rotation)
        cos = math.cos(rad)
        sin = math.sin(rad)
        points = [
            (
                center_x + (px - center_x) * cos - (py - center_y) * sin,
                center_y + (px - center_x) * sin + (py - center_y) * cos
            )
            for px, py in points
        ]
    draw.polygon(points, fill=color + (40,))

def draw_hexagon(draw, center_x, center_y, radius, color, width=1):
    """Draw a hexagon outline."""
    points = []
    for i in range(6):
        angle_deg = 60 * i - 90
        rad = math.radians(angle_deg)
        px = center_x + radius * math.cos(rad)
        py = center_y + radius * math.sin(rad)
        points.append((px, py))
    draw.polygon(points, outline=color + (80,), width=width)

def add_glow(img, center_x, center_y, radius, color):
    """Add a radial glow effect."""
    glow = Image.new('RGBA', (WIDTH, HEIGHT), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    for r in range(radius, 0, -4):
        alpha = int(40 * (1 - r / radius))
        c = color[:3] + (alpha,)
        glow_draw.ellipse(
            (center_x - r, center_y - r, center_x + r, center_y + r),
            fill=c
        )
    glow = glow.filter(ImageFilter.GaussianBlur(radius=20))
    img.paste(glow, (0, 0), glow)

def main():
    img = Image.new('RGBA', (WIDTH, HEIGHT), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # 1. Background gradient
    bg = create_gradient(WIDTH, HEIGHT, BG_TOP, BG_BOTTOM)
    img.paste(bg, (0, 0))

    # 2. Subtle vignette overlay
    vignette = Image.new('RGBA', (WIDTH, HEIGHT), (0, 0, 0, 0))
    v_draw = ImageDraw.Draw(vignette)
    for r in range(500, 0, -5):
        alpha = int(15 * (1 - r / 500))
        v_draw.ellipse(
            (WIDTH // 2 - r, HEIGHT // 2 - r, WIDTH // 2 + r, HEIGHT // 2 + r),
            outline=(0, 0, 0, alpha),
            width=2
        )
    vignette = vignette.filter(ImageFilter.GaussianBlur(radius=30))
    img.paste(vignette, (0, 0), vignette)

    # 3. Central glow behind text
    add_glow(img, WIDTH // 2, HEIGHT // 2 - 30, 250, (0, 80, 200))

    # 4. Grid lines - subtle tech background
    grid_img = Image.new('RGBA', (WIDTH, HEIGHT), (0, 0, 0, 0))
    g_draw = ImageDraw.Draw(grid_img)

    # Horizontal lines
    for y in range(0, HEIGHT, 40):
        alpha = 12 if y % 80 == 0 else 6
        g_draw.line([(0, y), (WIDTH, y)], fill=GRID_LINE + (alpha,), width=1)

    # Vertical lines
    for x in range(0, WIDTH, 40):
        alpha = 12 if x % 80 == 0 else 6
        g_draw.line([(x, 0), (x, HEIGHT)], fill=GRID_LINE + (alpha,), width=1)

    img.paste(grid_img, (0, 0), grid_img)

    # 5. Geometric accent elements

    # Top-left corner circuit pattern
    accent_draw = ImageDraw.Draw(img)

    # Hexagon cluster top-right
    for i, (cx, cy, r) in enumerate([
        (1080, 100, 60),
        (1100, 80, 40),
        (1060, 120, 35),
        (1120, 110, 25),
    ]):
        draw_hexagon(accent_draw, cx, cy, r, ACCENT_BLUE, width=2)

    # Hexagon cluster bottom-left
    for i, (cx, cy, r) in enumerate([
        (180, 540, 55),
        (160, 560, 38),
        (200, 520, 30),
        (150, 530, 22),
    ]):
        draw_hexagon(accent_draw, cx, cy, r, ACCENT_PURPLE, width=2)

    # Small dots grid pattern (decorative)
    for x in range(40, WIDTH, 80):
        for y in range(40, HEIGHT, 80):
            if abs(x - WIDTH // 2) > 200 or abs(y - HEIGHT // 2) > 100:
                r = random.randint(1, 2)
                accent_draw.ellipse(
                    (x - r, y - r, x + r, y + r),
                    fill=ACCENT_BLUE + (20,)
                )

    # 6. Connecting tech lines
    # Diagonal lines
    accent_draw.line([(0, 0), (200, 0)], fill=ACCENT_BLUE + (30,), width=1)
    accent_draw.line([(0, 0), (0, 150)], fill=ACCENT_BLUE + (30,), width=1)
    accent_draw.line([(WIDTH, HEIGHT), (WIDTH - 200, HEIGHT)], fill=ACCENT_PURPLE + (30,), width=1)
    accent_draw.line([(WIDTH, HEIGHT), (WIDTH, HEIGHT - 150)], fill=ACCENT_PURPLE + (30,), width=1)

    # Corner L-brackets
    bracket_len = 40
    accent_draw.line([(20, 20), (20 + bracket_len, 20)], fill=ACCENT_BLUE + (80,), width=2)
    accent_draw.line([(20, 20), (20, 20 + bracket_len)], fill=ACCENT_BLUE + (80,), width=2)
    accent_draw.line([(WIDTH - 20, 20), (WIDTH - 20 - bracket_len, 20)], fill=ACCENT_BLUE + (80,), width=2)
    accent_draw.line([(WIDTH - 20, 20), (WIDTH - 20, 20 + bracket_len)], fill=ACCENT_BLUE + (80,), width=2)
    accent_draw.line([(20, HEIGHT - 20), (20 + bracket_len, HEIGHT - 20)], fill=ACCENT_PURPLE + (80,), width=2)
    accent_draw.line([(20, HEIGHT - 20), (20, HEIGHT - 20 - bracket_len)], fill=ACCENT_PURPLE + (80,), width=2)
    accent_draw.line([(WIDTH - 20, HEIGHT - 20), (WIDTH - 20 - bracket_len, HEIGHT - 20)], fill=ACCENT_PURPLE + (80,), width=2)
    accent_draw.line([(WIDTH - 20, HEIGHT - 20), (WIDTH - 20, HEIGHT - 20 - bracket_len)], fill=ACCENT_PURPLE + (80,), width=2)

    # 7. Text rendering
    # Try to use system fonts, fall back to default
    font_paths = [
        "/System/Library/Fonts/Helvetica.ttc",
        "/System/Library/Fonts/HelveticaNeue.ttc",
        "/System/Library/Fonts/SFNSDisplay.ttf",
        "/System/Library/Fonts/SFNS.ttf",
        "/Library/Fonts/Arial.ttf",
        "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    ]

    # Try to find a good bold font
    title_font = None
    tagline_font = None
    footer_font = None
    small_font = None

    for fp in font_paths:
        try:
            if "Helvetica" in fp or "SFNS" in fp:
                title_font = ImageFont.truetype(fp, 88)
                tagline_font = ImageFont.truetype(fp, 28)
                footer_font = ImageFont.truetype(fp, 18)
                small_font = ImageFont.truetype(fp, 14)
                print(f"Using font: {fp}")
                break
            elif "Arial" in fp:
                title_font = ImageFont.truetype(fp, 88)
                tagline_font = ImageFont.truetype(fp, 28)
                footer_font = ImageFont.truetype(fp, 18)
                small_font = ImageFont.truetype(fp, 14)
                print(f"Using font: {fp}")
                break
        except Exception:
            continue

    # Try to find a bold variant
    bold_paths = [
        "/System/Library/Fonts/Helvetica.ttc",
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        "/System/Library/Fonts/Supplemental/Arial.ttf",
    ]
    for fp in bold_paths:
        try:
            title_font = ImageFont.truetype(fp, 96)
            print(f"Using bold font: {fp}")
            break
        except Exception:
            continue

    if title_font is None:
        title_font = ImageFont.load_default()
        tagline_font = ImageFont.load_default()
        footer_font = ImageFont.load_default()
        small_font = ImageFont.load_default()
        print("Using default font")

    # Draw "scaffold" - main title with glow effect
    title = "scaffold"
    title_color = TEXT_MAIN
    title_shadow_color = (0, 100, 255, 100)

    # Get text bounding box
    try:
        bbox = title_font.getbbox(title)
        tw = bbox[2] - bbox[0]
        th = bbox[3] - bbox[1]
    except Exception:
        tw, th = 500, 80

    title_x = (WIDTH - tw) // 2
    title_y = (HEIGHT - th) // 2 - 30

    # Shadow/glow layer for title
    title_glow = Image.new('RGBA', (WIDTH, HEIGHT), (0, 0, 0, 0))
    tg_draw = ImageDraw.Draw(title_glow)
    for offset in range(6, 0, -1):
        alpha = int(30 / (6 - offset + 1))
        tg_draw.text(
            (title_x - offset, title_y),
            title,
            font=title_font,
            fill=(0, 100, 255, alpha)
        )
        tg_draw.text(
            (title_x + offset, title_y),
            title,
            font=title_font,
            fill=(0, 100, 255, alpha)
        )
        tg_draw.text(
            (title_x, title_y - offset),
            title,
            font=title_font,
            fill=(0, 100, 255, alpha)
        )
        tg_draw.text(
            (title_x, title_y + offset),
            title,
            font=title_font,
            fill=(0, 100, 255, alpha)
        )

    # Blur the glow
    title_glow = title_glow.filter(ImageFilter.GaussianBlur(radius=12))
    img.paste(title_glow, (0, 0), title_glow)

    # Main title text with gradient effect
    # Draw multiple layers for a neon/tech feel
    accent_draw.text((title_x, title_y), title, font=title_font, fill=ACCENT_BLUE + (60,))
    accent_draw.text((title_x - 1, title_y - 1), title, font=title_font, fill=(100, 180, 255, 80))
    accent_draw.text((title_x, title_y), title, font=title_font, fill=TEXT_MAIN)

    # Underline accent bar
    bar_y = title_y + th + 12
    bar_width = tw + 40
    bar_x = (WIDTH - bar_width) // 2

    # Gradient bar
    for i in range(bar_width):
        progress = i / bar_width
        if progress < 0.5:
            r = int(0 + (0 * progress * 2))
            g = int(155 + (230 - 155) * progress * 2)
            b = int(255 + (200 - 255) * progress * 2)
        else:
            p = (progress - 0.5) * 2
            r = int(0 + (120 - 0) * p)
            g = int(230 + (80 - 230) * p)
            b = int(200 + (255 - 200) * p)
        accent_draw.line(
            [(bar_x + i, bar_y), (bar_x + i, bar_y + 3)],
            fill=(r, g, b, 200)
        )

    # Tagline
    tagline = "Universal Project Bootstrapper"
    try:
        tb = tagline_font.getbbox(tagline)
        tag_w = tb[2] - tb[0]
        tag_h = tb[3] - tb[1]
    except Exception:
        tag_w, tag_h = 400, 30

    tag_x = (WIDTH - tag_w) // 2
    tag_y = bar_y + 18

    # Tagline glow
    for offset in range(3, 0, -1):
        accent_draw.text(
            (tag_x - offset, tag_y), tagline, font=tagline_font,
            fill=(0, 80, 200, 30)
        )
        accent_draw.text(
            (tag_x + offset, tag_y), tagline, font=tagline_font,
            fill=(0, 80, 200, 30)
        )

    accent_draw.text((tag_x, tag_y), tagline, font=tagline_font, fill=TEXT_TAGLINE)

    # Footer - "AFS Agentics"
    footer = "AFS Agentics"
    try:
        fb = footer_font.getbbox(footer)
        fw = fb[2] - fb[0]
        fh = fb[3] - fb[1]
    except Exception:
        fw, fh = 150, 20

    foot_x = (WIDTH - fw) // 2
    foot_y = HEIGHT - 45

    # Decorative line above footer
    line_w = 60
    accent_draw.line(
        [(WIDTH // 2 - line_w, foot_y - 10), (WIDTH // 2 + line_w, foot_y - 10)],
        fill=ACCENT_BLUE + (60,), width=1
    )

    accent_draw.text((foot_x, foot_y), footer, font=footer_font, fill=TEXT_FOOTER)

    # Small decorative dots beside footer
    accent_draw.ellipse(
        (WIDTH // 2 - line_w - 8, foot_y - 2, WIDTH // 2 - line_w - 4, foot_y + 2),
        fill=ACCENT_BLUE + (100,)
    )
    accent_draw.ellipse(
        (WIDTH // 2 + line_w + 4, foot_y - 2, WIDTH // 2 + line_w + 8, foot_y + 2),
        fill=ACCENT_BLUE + (100,)
    )

    # 8. Additional subtle geometric decorations
    # A few faint concentric circles behind the title area
    for r in [280, 300, 320, 340]:
        accent_draw.ellipse(
            (WIDTH // 2 - r, HEIGHT // 2 - r, WIDTH // 2 + r, HEIGHT // 2 + r),
            outline=ACCENT_BLUE + (8,),
            width=1
        )

    # Small triangles as decoration
    draw_triangle(accent_draw, 200, 200, 30, ACCENT_CYAN, rotation=15)
    draw_triangle(accent_draw, 1080, 480, 25, ACCENT_PURPLE, rotation=45)
    draw_triangle(accent_draw, 150, 400, 20, ACCENT_BLUE, rotation=30)
    draw_triangle(accent_draw, 1150, 180, 22, ACCENT_CYAN, rotation=60)

    # 9. Final polish - subtle noise overlay
    noise = Image.new('RGBA', (WIDTH, HEIGHT), (0, 0, 0, 0))
    n_draw = ImageDraw.Draw(noise)
    for _ in range(3000):
        x = random.randint(0, WIDTH - 1)
        y = random.randint(0, HEIGHT - 1)
        v = random.randint(0, 30)
        n_draw.point((x, y), fill=(v, v, v, 5))
    img.paste(noise, (0, 0), noise)

    # Convert to RGB and save
    result = img.convert('RGB')
    result.save(OUTPUT, 'PNG')
    print(f"Cover image saved to: {OUTPUT}")
    print(f"Dimensions: {WIDTH}x{HEIGHT}")

if __name__ == "__main__":
    main()
