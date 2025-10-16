#target photoshop

function main() {
    if (app.documents.length === 0) {
        alert("Please open a document first.");
        return;
    }

    var doc = app.activeDocument;
    var dialog = new Window("dialog", "Artboard Color Layer Adder");

    dialog.add("statictext", undefined, "Options:");
    var checkboxGroup = dialog.add("group");
    checkboxGroup.orientation = "column";
    var colorCheckbox = checkboxGroup.add("checkbox", undefined, "Add color layers to all artboards");
    colorCheckbox.value = true;
    var unlockCheckbox = checkboxGroup.add("checkbox", undefined, "Unlock all layers");
    unlockCheckbox.value = true;

    var buttonGroup = dialog.add("group");
    buttonGroup.add("button", undefined, "OK", { name: "ok" });
    buttonGroup.add("button", undefined, "Cancel", { name: "cancel" });

    if (dialog.show() == 1) {
        if (unlockCheckbox.value) {
            unlockAllLayers(doc);
        }
        if (colorCheckbox.value) {
            addColorLayersToArtboards(doc);
        }
        
        // Collapse all artboards/groups in the layers panel
        collapseAllGroups();
    }
}

function addColorLayersToArtboards(doc) {
    var artboards = doc.layerSets;

    if (artboards.length === 0) {
        alert("No artboards found in this document.");
        return;
    }

    var log = "GROUPING AND COLORING ARTBOARDS:\n\n";
    log += "Found " + artboards.length + " artboards\n\n";

    // Available colors
    var colors = ["red", "orange", "yellow", "green", "blue", "violet", "gray"];
    var colorIndex = 0;
    
    // Group artboards by core name
    var groups = {};
    var groupOrder = [];
    
    for (var i = 0; i < artboards.length; i++) {
        var artboard = artboards[i];
        var coreName = extractCoreName(artboard.name);
        
        if (!groups[coreName]) {
            groups[coreName] = [];
            groupOrder.push(coreName);
        }
        groups[coreName].push(artboard);
    }
    
    log += "Found " + groupOrder.length + " unique groups:\n\n";
    
    // First pass: assign colors
    for (var i = 0; i < groupOrder.length; i++) {
        var groupName = groupOrder[i];
        var groupArtboards = groups[groupName];
        var color = colors[colorIndex % colors.length];
        
        log += "Group: \"" + groupName + "\" (" + groupArtboards.length + " artboards) -> " + color + "\n";
        
        for (var j = 0; j < groupArtboards.length; j++) {
            var artboard = groupArtboards[j];
            log += "  - " + artboard.name + "\n";
            setArtboardColor(artboard, color);
        }
        
        log += "\n";
        colorIndex++;
    }
    
    // Second pass: reorder artboards by moving them to the top in reverse order
    for (var i = groupOrder.length - 1; i >= 0; i--) {
        var groupArtboards = groups[groupOrder[i]];
        for (var j = groupArtboards.length - 1; j >= 0; j--) {
            moveArtboardToTop(groupArtboards[j]);
        }
    }
}

function extractCoreName(name) {
    // Remove month prefixes (jan, feb, mar, etc.)
    var months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
    var cleaned = name;
    
    for (var i = 0; i < months.length; i++) {
        var pattern = new RegExp("^" + months[i] + "_", "i");
        cleaned = cleaned.replace(pattern, "");
    }
    
    // Remove dimensions (e.g., 1200x1200, 1080x1080, etc.)
    cleaned = cleaned.replace(/_\d+x\d+$/i, "");
    
    return cleaned;
}

function setArtboardColor(artboard, colorName) {
    try {
        var ref = new ActionReference();
        ref.putIdentifier(stringIDToTypeID("layer"), artboard.id);
        
        var descSet = new ActionDescriptor();
        descSet.putReference(stringIDToTypeID("null"), ref);
        
        var descColor = new ActionDescriptor();
        descColor.putEnumerated(stringIDToTypeID("color"), stringIDToTypeID("color"), stringIDToTypeID(colorName));
        
        descSet.putObject(stringIDToTypeID("to"), stringIDToTypeID("layer"), descColor);
        
        executeAction(stringIDToTypeID("set"), descSet, DialogModes.NO);
    } catch(e) {
        // Silently fail
    }
}

function moveArtboardToTop(artboard) {
    try {
        var ref = new ActionReference();
        ref.putIdentifier(stringIDToTypeID("layer"), artboard.id);
        
        var refTarget = new ActionReference();
        refTarget.putEnumerated(stringIDToTypeID("layer"), stringIDToTypeID("ordinal"), stringIDToTypeID("front"));
        
        var desc = new ActionDescriptor();
        desc.putReference(stringIDToTypeID("null"), ref);
        desc.putReference(stringIDToTypeID("to"), refTarget);
        desc.putBoolean(stringIDToTypeID("adjustment"), false);
        
        executeAction(stringIDToTypeID("move"), desc, DialogModes.NO);
    } catch(e) {
        // Silently fail if move doesn't work
    }
}

function unlockAllLayers(doc) {
    // Unlock all layers using ActionDescriptor for speed
    try {
        var ref = new ActionReference();
        ref.putEnumerated(stringIDToTypeID("layer"), stringIDToTypeID("ordinal"), stringIDToTypeID("targetEnum"));
        
        var desc = new ActionDescriptor();
        desc.putReference(stringIDToTypeID("null"), ref);
        desc.putBoolean(stringIDToTypeID("layerLocking"), false);
        
        executeAction(stringIDToTypeID("applyLocking"), desc, DialogModes.NO);
    } catch(e) {
        // Fallback to recursive method
        unlockLayersRecursive(doc);
    }
}

function unlockLayersRecursive(parent) {
    for (var i = 0; i < parent.artLayers.length; i++) {
        try {
            parent.artLayers[i].allLocked = false;
        } catch(e) {}
    }
    
    for (var i = 0; i < parent.layerSets.length; i++) {
        try {
            parent.layerSets[i].allLocked = false;
        } catch(e) {}
        unlockLayersRecursive(parent.layerSets[i]);
    }
}

function collapseAllGroups() {
    try {
        var desc = new ActionDescriptor();
        executeAction(stringIDToTypeID("collapseAllGroupsEvent"), desc, DialogModes.NO);
    } catch(e) {
        // Silently fail if collapse doesn't work
    }
}

main();
