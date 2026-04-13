from pathlib import Path

path = Path('js/skills.js')
text = path.read_text()

java_start = '      {\n        "name": "Java",'
java_end = '      },\n      {\n        "name": "Linux",'
if java_start not in text or java_end not in text:
    raise SystemExit('Java block markers not found')

new_java_block = '''      {
        "name": "Java",
        "tag": "LANGUAGES & SYSTEMS",
        "iconSvg": '<path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2H6V4zm0 4h12v3a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V8zm2 6h8v2H8zm-1 4h10v2H7z" fill="currentColor"/>'
      },
      {
        "name": "PHP",
        "tag": "LANGUAGES & SYSTEMS",
        "iconSvg": '<path d="M5 7h14a1 1 0 011 1v2a3 3 0 01-3 3h-2a1 1 0 110-2h1a1 1 0 001-1V8H6v2h3a1 1 0 010 2H6a3 3 0 01-3-3V8a1 1 0 011-1zM14 9v2a1 1 0 01-1 1h-1a1 1 0 010-2h1V9h1z" fill="currentColor"/>'
      },
      {
        "name": "R",
        "tag": "LANGUAGES & SYSTEMS",
        "iconSvg": '<path d="M4 4h7a4 4 0 010 8h-3v4H4V4zm4 2H6v4h2a2 2 0 000-4zm0 6v-2H6v2h2zm9-6h-4v10h-2V6h-2V4h8v2z" fill="currentColor"/>'
      },'''

before, rest = text.split(java_start, 1)
mid, after = rest.split(java_end, 1)
text = before + new_java_block + after

numpy_start = '      {\n        "name": "NumPy",'
numpy_end = '      },\n      {\n        "name": "TensorFlow",'
new_numpy_block = '''      {
        "name": "NumPy",
        "tag": "ML & DATA",
        "iconSvg": '<path d="M10.315 4.876L6.3048 2.8517l-4.401 2.1965 4.1186 2.0683zm1.8381.9277l4.2045 2.1223-4.3622 2.1906-4.125-2.0718zm5.6153-2.9213l4.3193 2.1658-3.863 1.9402-4.2131-2.1252zm-1.859-.9329L12.021 0 8.1742 1.9193l4.0068 2.0208zm-3.0401 16.7443V24l4.7107-2.3507-.0053-5.3085zm4.7037-4.2057l-.0052-5.2528-4.6985 2.3356v5.2546zm5.6553-.9845v5.327l-4.0178 2.0052-.0029-5.3028zm0-1.8626V6.4214l-4.0253 2.001.0034 5.2633zM11.2062 11.571L8.0333 9.9756v6.895s-3.8804-8.2564-4.2399-8.998c-.0463-.0957-.2371-.2007-.2858-.2262C2.8118 7.2812.773 6.2485.773 6.2485V18.43l2.8204 1.5076v-6.3674s3.8392 7.3775 3.878 7.458c.0389.0807.4245.8582.8362 1.1314.5485.363 2.8992 1.7766 2.8992 1.7766z" fill="currentColor"/>'
      },
      {
        "name": "Matplotlib",
        "tag": "ML & DATA",
        "iconSvg": '<path d="M3 18h18v2H3zm2-6.5l4-3.5 3 4 4-5.5 3 6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
      },
      {
        "name": "Seaborn",
        "tag": "ML & DATA",
        "iconSvg": '<path d="M3 13c4-5 6-3 9-1 2 2 4 4 6 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
      },'''

if numpy_start not in text or numpy_end not in text:
    raise SystemExit('NumPy block markers not found')

before, rest = text.split(numpy_start, 1)
mid, after = rest.split(numpy_end, 1)
text = before + new_numpy_block + after

tools_start = '      {\n        "name": "Git & Version Control",'
if tools_start not in text:
    raise SystemExit('Git & Version Control marker not found')

insert_after = '      {\n        "name": "Git & Version Control",'
new_tools = '''      {
        "name": "Git & Version Control",
        "tag": "TOOLS",
        "iconSvg": '<path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187" fill="currentColor"/>'
      },
      {
        "name": "MongoDB",
        "tag": "DATABASES",
        "iconSvg": '<path d="M12 0C8 3.8 6 6.5 6 9.4c0 2.8 2 4.5 6 7.1 4-2.6 6-4.4 6-7.1C18 6.5 16 3.8 12 0zm0 11.2c-1.8-1.4-3.4-2.6-3.4-4.8C8.6 4.5 9.8 3 12 3c2.2 0 3.4 1.5 3.4 3.4 0 2.2-1.6 3.4-3.4 4.8z" fill="currentColor"/>'
      },
      {
        "name": "Tableau",
        "tag": "TOOLS",
        "iconSvg": '<path d="M11 2h2v2h-2zM7 4h2v2H7zM2 7h2v2H2zM9 7h2v2H9zM14 7h2v2h-2zM18 6h2v2h-2zM7 10h2v2H7zM11 11h2v2h-2zM15 11h2v2h-2zM13 14h2v2h-2zM8 15h2v2H8z" fill="currentColor"/>'
      },'''

before, rest = text.split(tools_start, 1)
if len(rest) == 1:
    raise SystemExit('Git & Version Control block marker found but rest split failed')

closing_marker = '\n    ]\n  }\n]'
if closing_marker not in rest:
    raise SystemExit('Tools section closing marker not found')

tool_body, tail = rest.split(closing_marker, 1)
text = before + new_tools + closing_marker + tail

path.write_text(text)
print('skills.js patched successfully')
