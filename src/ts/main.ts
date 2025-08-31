console.log("Hello from TS!")

/*
ModAction early on to support undo/redo. We have an undo stack and redo stack.
We have actionTemplates, which given the data to use to mutate the current state 
  produces a forwardAction. The forwardAction given the current state does the action.
A backwardAction can be created with the forwardAction given the currrent state, and the 
  backwardAction given the after state undoes the action if it were done on the current state.
We register the actionTemplate with the main ModAction and can only do it through there.
Adds undo and redo buttons
Structure such that it can be adapted into a tree later on
Create compound actions
- Allow checking the previous action and aggregating both one action
- Allow just creating aggregate actions
Make all actions have a .tostatustext
Note: How to ensure no mutations happen when not in ModAction? 
Note: Consider instead storing snapshots at some points????

ModPreferences for settings like keybinds with ui like https://youtu.be/k0EXPdjE7FQ?t=30

[Settings] [Files]
[Run]

modRun should be in a play/pause button which expands into a little sidebar with 2 tabs, run and IO.
Tab through https://www.w3schools.com/howto/default.asp
ModPointer should spawn a little hovering window beside the clicked pointer.
ModFile has its own file icon beside the settings icon.
ModEdit has the normal tab toggle, and the placing value down will also be through a keybind.

Each module should request its dependencies from the object passed into it to get its interface object.

Modules:
- ModStatusText: Text at the bottom left which disappears after a while, like in sublime text.

- ModPreferences: Implements settings
- ModKeybind: Listens for unhandled keyboard inputs and calls callbacks. Keybinds work with ModPreferences.

- ModAction: Implements actions (changing settings is not an action) 

- ModBefunge: Implements core befunge functionality.
- ModFile: Implements saving and loading

- ModFungescreen: Implements the easily extensible fungespace display
- ModHighlight: Implements syntax highlighting
- ModTooltip: Implements the ability to stick a rectaingle with ui elements beside a point.

- ModCursor: Implements the cursor.
- ModEdit: Implements editing with a callback for OnEdit.
- ModGrab: Implement selecting stuff
- ModRefer: Implement the little reference square from Fungelet V1

- ModRun: Implements having and running the befunge program.
- ModPointers: Implements interacting with pointers
*/