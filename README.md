# Artboard Color Organizer

A Photoshop JSX script that automatically groups, colors, and organizes artboards based on their naming patterns.

## Features

- **Smart Grouping**: Automatically groups artboards with similar names (ignoring month prefixes and dimension suffixes)
- **Color Coding**: Assigns unique colors to each artboard group for easy visual identification
- **Auto-Reordering**: Organizes artboards in the layers panel so same-colored groups are together
- **Batch Unlock**: Optionally unlocks all layers in the document
- **Auto-Collapse**: Collapses all artboards in the layers panel for a clean workspace

## Installation

1. Download `artboard-cleaner.jsx`
2. Place it in your Photoshop Scripts folder:
   - **macOS**: `/Applications/Adobe Photoshop [Version]/Presets/Scripts/`
   - **Windows**: `C:\Program Files\Adobe\Adobe Photoshop [Version]\Presets\Scripts\`
3. Restart Photoshop (if running)

## Usage

### Running the Script

1. Open a Photoshop document with artboards
2. Go to `File > Scripts > artboard-cleaner.jsx`
3. A dialog will appear with two options:
   - **Add color layers to all artboards** (checked by default)
   - **Unlock all layers** (checked by default)
4. Click **OK** to run

### How It Works

The script intelligently groups artboards by extracting their "core name":

**Example:**
- `oct_Equinox_1200x1200` → Core name: `Equinox`
- `nov_Equinox_1080x1080` → Core name: `Equinox`
- `oct_Solstice_1200x1200` → Core name: `Solstice`

All artboards with the same core name will receive the same color and be grouped together in the layers panel.

### Naming Pattern Recognition

The script removes:
- **Month prefixes**: `jan_`, `feb_`, `mar_`, `apr_`, `may_`, `jun_`, `jul_`, `aug_`, `sep_`, `oct_`, `nov_`, `dec_`
- **Dimension suffixes**: `_1200x1200`, `_1080x1080`, etc. (any `_[number]x[number]` pattern)

### Available Colors

The script cycles through these colors for each group:
1. Red
2. Orange
3. Yellow
4. Green
5. Blue
6. Violet
7. Gray

If you have more than 7 groups, colors will repeat.

## Keyboard Shortcut (Recommended)

For faster access, assign a keyboard shortcut:

1. Go to `Edit > Keyboard Shortcuts`
2. Under "Application Menus", expand `File > Scripts`
3. Find `artboard-cleaner.jsx`
4. Assign your preferred shortcut (e.g., `Cmd+Shift+A` on Mac or `Ctrl+Shift+A` on Windows)

## Use Cases

- **Social Media Templates**: Organize multiple size variations of the same design
- **Marketing Materials**: Group related artboards by campaign or theme
- **Design Systems**: Color-code component variations
- **Client Deliverables**: Organize multiple versions with date/size variations

## Requirements

- Adobe Photoshop CC 2015 or later
- Document with artboards (LayerSets)

## Compatibility

Tested on:
- Adobe Photoshop Beta (2024)
- macOS

Should work on all modern versions of Photoshop that support JSX scripting.

## Troubleshooting

**Script doesn't appear in File > Scripts menu**
- Make sure the file is in the correct Scripts folder
- Restart Photoshop

**Colors aren't being applied**
- Ensure you're working with artboards (not regular layer groups)
- Check that the first checkbox is enabled in the dialog

**Layers aren't reordering**
- This is a known limitation in some Photoshop versions
- The color coding will still work correctly

**Script runs slowly**
- Large documents with many artboards may take a few seconds
- The unlock operation processes all layers recursively

## License

MIT License - Feel free to modify and distribute

## Contributing

Issues and pull requests welcome!

## Author

Created for efficient artboard management in Photoshop workflows.
