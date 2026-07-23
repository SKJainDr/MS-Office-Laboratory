/* =========================================================================
   MS OFFICE LAB QUEST — Content Data
   Invertis University Bareilly | MS Office Lab
   Syllabus: VOI001 — Introduction of MS-Office (B.Sc. Vocational)
   ========================================================================= */

const APP_META = {
  word:  { label: "MS Word",       color: "#2B6CB0", colorDark: "#5B9BE6", glyph: "W" },
  excel: { label: "MS Excel",      color: "#1E9E63", colorDark: "#3FCB8C", glyph: "X" },
  ppt:   { label: "MS PowerPoint", color: "#E2532B", colorDark: "#FF7B4D", glyph: "P" }
};

/* Question type reference:
   mcq        { prompt, options[], correct(index), explain }
   truefalse  { prompt, correct(bool), explain }
   fill       { prompt, accepted[](lowercase strings, matched loosely), hint, explain }
   click      { prompt, ribbon(group label shown), options[], correct(index), explain }
*/

const SECTIONS = [
// ============================================================ 1
{
  id: "word-basics", app: "word",
  title: "Word Foundations",
  tagline: "Ribbon, typing & your first edits",
  subs: [
    { id:"w1-1", title:"Meet the Ribbon", type:"click",
      prompt:"You need to change the font, apply Bold and adjust paragraph spacing. Which Ribbon tab do you click first?",
      ribbon:"Ribbon Tabs",
      options:["File","Home","Insert","View"], correct:1,
      explain:"The Home tab holds the Font, Paragraph and Styles groups — your most-used formatting tools." },
    { id:"w1-2", title:"Aligning Text", type:"mcq",
      prompt:"Which keyboard shortcut centers the selected paragraph?",
      options:["Ctrl+L","Ctrl+E","Ctrl+R","Ctrl+J"], correct:1,
      explain:"Ctrl+E centers text. Ctrl+L, Ctrl+R and Ctrl+J are left, right and justify." },
    { id:"w1-3", title:"Cut, Copy & Paste", type:"mcq",
      prompt:"You want to duplicate a sentence elsewhere in the document without removing the original. Which pair of shortcuts do you use?",
      options:["Ctrl+X then Ctrl+V","Ctrl+C then Ctrl+V","Ctrl+C then Ctrl+P","Ctrl+A then Ctrl+X"], correct:1,
      explain:"Copy (Ctrl+C) keeps the original in place; Paste (Ctrl+V) places the duplicate. Cut (Ctrl+X) removes the original." },
    { id:"w1-4", title:"Select All & Clear", type:"truefalse",
      prompt:"True or False: 'Clear Formatting' (in the Font group) deletes the selected text, not just its formatting.",
      correct:false,
      explain:"Clear Formatting only strips bold/italic/color/styles — the text itself stays. Use Delete to remove text." },
    { id:"w1-5", title:"Find & Replace", type:"fill",
      prompt:"Type the keyboard shortcut that opens the Find & Replace dialog box directly on the Replace tab.",
      accepted:["ctrl+h","ctrl h"], hint:"Two keys — Ctrl and a letter.",
      explain:"Ctrl+H opens Replace directly. (Ctrl+F opens Find only.)" },
    { id:"w1-6", title:"Saving Your Work", type:"mcq",
      prompt:"You've already saved 'Assignment.docx' once, and now want to keep the original but also save a second copy named 'Assignment_Final.docx'. What do you use?",
      options:["Save","Save As","New","Close"], correct:1,
      explain:"Save As lets you create a new file (new name/location) while leaving the original untouched." },
    { id:"w1-7", title:"New, Open & Close", type:"mcq",
      prompt:"Which command starts a brand-new blank document?",
      options:["Open","New","Save As","Print"], correct:1,
      explain:"New (Ctrl+N) creates a fresh blank document from a template or blank canvas." }
  ]
},

// ============================================================ 2
{
  id: "word-formatting", app: "word",
  title: "Fonts, Paragraphs & Styles",
  tagline: "Make it look the way it should",
  subs: [
    { id:"w2-1", title:"Bold, Italic, Underline", type:"mcq",
      prompt:"Which shortcut applies Italic formatting?",
      options:["Ctrl+B","Ctrl+I","Ctrl+U","Ctrl+T"], correct:1,
      explain:"Ctrl+I = Italic, Ctrl+B = Bold, Ctrl+U = Underline." },
    { id:"w2-2", title:"The Font Group", type:"click",
      prompt:"You want to change font size and font colour together. Which Home-tab group do you open?",
      ribbon:"Home Tab Groups",
      options:["Paragraph","Font","Styles","Editing"], correct:1,
      explain:"Font Size, Font Color, Bold/Italic/Underline and Text Case all live in the Font group." },
    { id:"w2-3", title:"Line & Paragraph Spacing", type:"mcq",
      prompt:"To increase the space between lines inside a paragraph, which command do you use?",
      options:["Line and Paragraph Spacing (Home > Paragraph)","Page Margins (Layout)","Text Wrap (Insert)","Column Break"], correct:0,
      explain:"Line and Paragraph Spacing in the Paragraph group controls line height and space before/after paragraphs." },
    { id:"w2-4", title:"Tabs & Indents", type:"truefalse",
      prompt:"True or False: The horizontal ruler lets you drag markers to set First Line Indent and Hanging Indent.",
      correct:true,
      explain:"The top ruler shows draggable indent markers — First Line, Hanging, and Left/Right indent." },
    { id:"w2-5", title:"Built-in Styles", type:"mcq",
      prompt:"Where do you find the gallery of built-in styles like 'Heading 1' and 'Title'?",
      options:["Home tab > Styles group","Insert tab > Text group","Review tab","File tab"], correct:0,
      explain:"The Styles gallery sits on the Home tab, letting you apply and modify Heading/Title/Normal styles instantly." },
    { id:"w2-6", title:"Table of Contents", type:"mcq",
      prompt:"A Table of Contents automatically updates its page numbers only if the headings were formatted using...",
      options:["Bold text","Built-in Heading styles","Text boxes","WordArt"], correct:1,
      explain:"Word scans documents for Heading styles (Heading 1, 2, 3...) to auto-build and refresh a Table of Contents." },
    { id:"w2-7", title:"Footnote vs Endnote", type:"mcq",
      prompt:"A citation note that must appear at the very end of the whole document (not the bottom of the page) should be inserted as a:",
      options:["Footnote","Endnote","Text Box","Comment"], correct:1,
      explain:"Footnotes sit at the bottom of the same page; Endnotes collect at the end of the document." }
  ]
},

// ============================================================ 3
{
  id: "word-lists-objects", app: "word",
  title: "Lists, Graphics & Tables",
  tagline: "Bullets, pictures, and building tables",
  subs: [
    { id:"w3-1", title:"Bullets vs Numbering", type:"mcq",
      prompt:"You are listing 5 sequential installation steps that must be followed in order. Which list type fits best?",
      options:["Bulleted list","Numbered list","Multilevel list with letters only","No list — plain paragraphs"], correct:1,
      explain:"Numbered lists show sequence/order; bullets are for unordered items of equal weight." },
    { id:"w3-2", title:"Multilevel Lists", type:"click",
      prompt:"Which button creates a nested outline like '1. → a. → i.' across multiple indent levels?",
      ribbon:"Paragraph Group",
      options:["Bullets","Numbering","Multilevel List","Sort"], correct:2,
      explain:"Multilevel List builds outline-style nested numbering across several indent levels at once." },
    { id:"w3-3", title:"Inserting Pictures & SmartArt", type:"mcq",
      prompt:"To insert a picture, clipart, SmartArt diagram, or WordArt into your document, which Ribbon tab do you use?",
      options:["Home","Insert","Layout","References"], correct:1,
      explain:"The Insert tab houses Pictures, Shapes, SmartArt, WordArt, Charts, Tables and more." },
    { id:"w3-4", title:"WordArt & Text Boxes", type:"truefalse",
      prompt:"True or False: A Text Box can be moved freely around the page, independent of the normal paragraph flow.",
      correct:true,
      explain:"Text boxes float above the text layer, so you can drag and position them anywhere on the page." },
    { id:"w3-5", title:"Inserting a Table", type:"fill",
      prompt:"Complete the menu path: to insert a table you go to the ____ tab, then click Table.",
      accepted:["insert"], hint:"Same tab used for pictures and shapes.",
      explain:"Insert > Table lets you choose the number of rows and columns, or draw a custom table." },
    { id:"w3-6", title:"Merge & Split Cells", type:"mcq",
      prompt:"You have a table and want one wide cell across the top row as a heading. What do you do to the top-row cells?",
      options:["Split Cells","Merge Cells","Delete Cells","Distribute Columns"], correct:1,
      explain:"Merge Cells combines multiple selected cells into one — perfect for a heading row." },
    { id:"w3-7", title:"Borders & Shading", type:"click",
      prompt:"You want to add a decorative border around the entire page. Which tab holds 'Page Borders'?",
      ribbon:"Ribbon Tabs",
      options:["Design","Home","View","Mailings"], correct:0,
      explain:"Design tab (or Layout in some versions) contains Page Borders and Page Color for whole-page decoration." }
  ]
},

// ============================================================ 4
{
  id: "word-advanced", app: "word",
  title: "Headers, Mail Merge & Proofing",
  tagline: "Finish, merge and print like a pro",
  subs: [
    { id:"w4-1", title:"Headers & Footers", type:"mcq",
      prompt:"Which tab lets you insert a custom Header or Footer (with page numbers, date, or a logo)?",
      options:["Insert","References","Review","Mailings"], correct:0,
      explain:"Insert > Header & Footer gives you built-in designs plus the option to add objects like a logo." },
    { id:"w4-2", title:"Section Breaks", type:"truefalse",
      prompt:"True or False: You must add a Section Break if you want different headers/footers on different parts of the same document.",
      correct:true,
      explain:"Section breaks let each section have its own header/footer, margins, or page orientation." },
    { id:"w4-3", title:"Mail Merge — Correct Order", type:"mcq",
      prompt:"Which sequence correctly describes a Mail Merge?",
      options:[
        "Preview results → Select recipients → Write letter → Finish & Merge",
        "Start Mail Merge → Select recipients (address list) → Insert merge fields → Preview → Finish & Merge",
        "Finish & Merge → Insert fields → Start Mail Merge",
        "Insert fields → Print → Select recipients"],
      correct:1,
      explain:"The Mail Merge Wizard flows: start the merge, choose/import the address list, insert fields, preview, then finish." },
    { id:"w4-4", title:"Mail Merge Data Source", type:"mcq",
      prompt:"For a Mail Merge, your recipient address list can be imported directly from which file type?",
      options:["An Excel workbook","A PowerPoint slide","An image file","An audio file"], correct:0,
      explain:"Word can import an address list from an Excel file, Outlook contacts, or type a new list." },
    { id:"w4-5", title:"Spelling & Grammar", type:"fill",
      prompt:"Type the function key that launches the Spelling & Grammar check.",
      accepted:["f7"], hint:"It's a function key at the top of the keyboard.",
      explain:"Pressing F7 opens the Spelling & Grammar pane to review the whole document." },
    { id:"w4-6", title:"AutoCorrect Options", type:"mcq",
      prompt:"AutoCorrect is most useful for:",
      options:["Automatically fixing common typing mistakes as you type","Formatting page margins","Creating mail merge fields","Inserting page numbers"], correct:0,
      explain:"AutoCorrect silently fixes common typos (like 'teh' → 'the') as you type." },
    { id:"w4-7", title:"Page Setup for Printing", type:"mcq",
      prompt:"Before printing, you want to change the top/bottom/left/right margins. Where do you go?",
      options:["Layout tab > Margins","View tab > Zoom","Home tab > Font","References tab"], correct:0,
      explain:"Layout (Page Setup) > Margins lets you set or customize page margins before Print Preview." }
  ]
},

// ============================================================ 5
{
  id: "excel-basics", app: "excel",
  title: "Excel Foundations",
  tagline: "Rows, columns & your first worksheet",
  subs: [
    { id:"x1-1", title:"Rows, Columns & Cells", type:"mcq",
      prompt:"A single cell reference like 'C5' means:",
      options:["Row C, Column 5","Column C, Row 5","Sheet C, Cell 5","Cell number 5 on Sheet C"], correct:1,
      explain:"Cell references read Column-then-Row: C5 = Column C, Row 5." },
    { id:"x1-2", title:"Jumping to A1", type:"fill",
      prompt:"Type the keyboard shortcut that instantly jumps the cursor back to cell A1.",
      accepted:["ctrl+home","ctrl home"], hint:"Ctrl + a navigation key.",
      explain:"Ctrl+Home returns you to cell A1 from anywhere in the worksheet." },
    { id:"x1-3", title:"Entering Data & AutoFill", type:"mcq",
      prompt:"You typed 'Monday' in A1 and want Tuesday, Wednesday... to fill automatically in the cells below. What do you drag?",
      options:["The Name Box","The Fill Handle (small square at the cell's corner)","The Formula Bar","The Sheet Tab"], correct:1,
      explain:"Dragging the Fill Handle extends smart series like days, months, or numbers automatically." },
    { id:"x1-4", title:"Formatting Numbers", type:"mcq",
      prompt:"To display a value like 25000 as currency (₹25,000.00), you apply which format?",
      options:["Currency/Accounting Number Format","Text Format","General Format","Percentage Format"], correct:0,
      explain:"The Currency/Accounting format (Home > Number group) adds the symbol, commas and decimals." },
    { id:"x1-5", title:"Wrap Text & Merge Center", type:"click",
      prompt:"You want a long heading to wrap onto two lines inside one cell, and also merge A1:D1 into a single centered title cell. Which Home-tab group has both tools?",
      ribbon:"Home Tab Groups",
      options:["Alignment","Number","Font","Cells"], correct:0,
      explain:"Wrap Text and Merge & Center both live in the Alignment group on the Home tab." },
    { id:"x1-6", title:"Freezing Panes", type:"mcq",
      prompt:"You have a huge worksheet and want the header row to stay visible while scrolling down. Which feature do you use?",
      options:["Freeze Panes (View tab)","Sort & Filter","Conditional Formatting","Page Break Preview"], correct:0,
      explain:"View > Freeze Panes locks chosen rows/columns in place while the rest of the sheet scrolls." },
    { id:"x1-7", title:"Undo & Redo", type:"fill",
      prompt:"Type the shortcut to REDO an action you just undid (the standard Windows shortcut).",
      accepted:["ctrl+y","ctrl y"], hint:"Ctrl and a letter near Z.",
      explain:"Ctrl+Z undoes, Ctrl+Y redoes the last undone action." }
  ]
},

// ============================================================ 6
{
  id: "excel-formulas", app: "excel",
  title: "Formulas & Functions",
  tagline: "Make the spreadsheet calculate for you",
  subs: [
    { id:"x2-1", title:"Writing Your First Formula", type:"fill",
      prompt:"Write a formula that adds the values in cells A1 and B1 together.",
      accepted:["=a1+b1","=b1+a1"], hint:"Every formula starts with an equals sign.",
      explain:"=A1+B1 adds the two cell values. Every Excel formula must begin with '='." },
    { id:"x2-2", title:"Relative vs Absolute References", type:"mcq",
      prompt:"You want a reference to cell B2 to stay fixed (not change) when you copy the formula to other cells. How do you write it?",
      options:["B2","$B$2","B$2 only","2B"], correct:1,
      explain:"Dollar signs ($B$2) lock both the column and row so the reference doesn't shift when copied — an absolute reference." },
    { id:"x2-3", title:"The SUM Function", type:"fill",
      prompt:"Write a formula using the SUM function to total the range A1 to A10.",
      accepted:["=sum(a1:a10)"], hint:"Function name, then the range in parentheses with a colon.",
      explain:"=SUM(A1:A10) adds every value in that cell range." },
    { id:"x2-4", title:"SUMIF & COUNTIF", type:"mcq",
      prompt:"You want to count how many cells in range A1:A20 contain the text 'Pass'. Which function fits?",
      options:["SUM(A1:A20)","COUNTIF(A1:A20,\"Pass\")","AVERAGE(A1:A20)","VLOOKUP(A1:A20)"], correct:1,
      explain:"COUNTIF(range, criteria) counts cells matching a specific condition, like the text 'Pass'." },
    { id:"x2-5", title:"VLOOKUP Basics", type:"mcq",
      prompt:"VLOOKUP is mainly used to:",
      options:["Sort a column alphabetically","Search for a value in the first column of a range and return a value from another column in the same row","Format cells with colors","Insert a chart"], correct:1,
      explain:"VLOOKUP looks up a value vertically (in the leftmost column) and returns a related value from that row." },
    { id:"x2-6", title:"Date Functions", type:"fill",
      prompt:"Which function returns today's date automatically, and updates every time the sheet recalculates? (Write it with parentheses.)",
      accepted:["=today()","today()"], hint:"A short function name, all caps, no arguments.",
      explain:"=TODAY() always shows the current date and refreshes automatically." },
    { id:"x2-7", title:"Text Functions", type:"mcq",
      prompt:"To join the text in A1 and B1 into one cell (e.g. First name + Last name), which function/operator works?",
      options:["SUM or +","CONCAT or the & operator","AVERAGE","COUNTIF"], correct:1,
      explain:"CONCAT(A1,B1) or the formula =A1&B1 joins text from multiple cells together." }
  ]
},

// ============================================================ 7
{
  id: "excel-data-tools", app: "excel",
  title: "Sorting, Charts & PivotTables",
  tagline: "Turn raw data into insight",
  subs: [
    { id:"x3-1", title:"Sort Ascending/Descending", type:"mcq",
      prompt:"You want to arrange a list of student names alphabetically from A to Z. Which sort order do you choose?",
      options:["Descending","Ascending","Custom List","Filter by Color"], correct:1,
      explain:"Ascending order arranges text A→Z and numbers smallest→largest." },
    { id:"x3-2", title:"Number Filter vs Text Filter", type:"mcq",
      prompt:"To show only rows where Marks are 'Greater Than 60', which filter type do you use?",
      options:["Text Filter","Number Filter","Date Filter","Color Filter"], correct:1,
      explain:"Number Filters offer comparisons like Greater Than, Less Than, and Between for numeric columns." },
    { id:"x3-3", title:"Conditional Formatting", type:"truefalse",
      prompt:"True or False: Conditional Formatting can automatically highlight cells in red if a value falls below a set threshold.",
      correct:true,
      explain:"Conditional Formatting applies rule-based formatting (colors, icons, data bars) based on cell values." },
    { id:"x3-4", title:"Inserting a Chart", type:"click",
      prompt:"You've selected your data range and want to insert a Column or Pie chart. Which Ribbon tab do you click?",
      ribbon:"Ribbon Tabs",
      options:["Home","Insert","Data","Formulas"], correct:1,
      explain:"Insert tab > Charts group holds Column, Bar, Pie, Line and other chart types." },
    { id:"x3-5", title:"Chart Elements", type:"mcq",
      prompt:"Which chart element explains what each color/series in the chart represents?",
      options:["Chart Title","Legend","Data Labels","Gridlines"], correct:1,
      explain:"The Legend maps colors/patterns in the chart to the series or category names." },
    { id:"x3-6", title:"PivotTables", type:"mcq",
      prompt:"A PivotTable is best used to:",
      options:["Add a border around cells","Summarize and cross-tabulate large amounts of data quickly","Check spelling","Insert a picture"], correct:1,
      explain:"PivotTables let you summarize, group and reorganize large datasets interactively without new formulas." },
    { id:"x3-7", title:"Print Area & Titles", type:"mcq",
      prompt:"You only want to print a specific block of cells, not the whole worksheet. Which feature do you set?",
      options:["Print Area (Page Layout tab)","Freeze Panes","AutoFilter","Data Validation"], correct:0,
      explain:"Page Layout > Print Area lets you select exactly which cells get printed." }
  ]
},

// ============================================================ 8
{
  id: "ppt-basics", app: "ppt",
  title: "PowerPoint Foundations",
  tagline: "Slides, layouts and themes",
  subs: [
    { id:"p1-1", title:"New, Save & Save As", type:"mcq",
      prompt:"You've been editing 'Seminar.pptx' and want to keep the original file untouched while saving your edited version under a new name. What do you use?",
      options:["Save","Save As","Close","New"], correct:1,
      explain:"Save As creates a separate copy with a new name/location, leaving the original file as it was." },
    { id:"p1-2", title:"Slide Layouts", type:"mcq",
      prompt:"You want a slide with a big title and a bulleted content area below it. Which layout best fits?",
      options:["Blank","Title and Content","Two Content","Section Header"], correct:1,
      explain:"'Title and Content' provides a title placeholder plus a content/bullet-list placeholder." },
    { id:"p1-3", title:"Applying Themes", type:"click",
      prompt:"Which Ribbon tab lets you apply a ready-made Theme (colors, fonts, effects) to your whole presentation?",
      ribbon:"Ribbon Tabs",
      options:["Design","Home","Slide Show","Review"], correct:0,
      explain:"The Design tab holds the Themes gallery plus Variants for color schemes." },
    { id:"p1-4", title:"Slide Views", type:"mcq",
      prompt:"Which view shows small thumbnails of all your slides at once — great for rearranging their order?",
      options:["Normal View","Slide Sorter View","Reading View","Notes Page View"], correct:1,
      explain:"Slide Sorter View displays all slides as thumbnails so you can drag to reorder them easily." },
    { id:"p1-5", title:"Bullets in Slides", type:"truefalse",
      prompt:"True or False: You can apply multilevel bullet/number formatting inside a PowerPoint content placeholder, just like in Word.",
      correct:true,
      explain:"Content placeholders support multilevel bullets and numbering with the Tab key to demote levels." },
    { id:"p1-6", title:"Duplicating Slides", type:"mcq",
      prompt:"You want an exact copy of Slide 3 to use as a starting point for Slide 4. What's the quickest way?",
      options:["Right-click Slide 3 thumbnail > Duplicate Slide","Delete Slide 3","Insert a new blank slide and retype everything","Use Find & Replace"], correct:0,
      explain:"Duplicate Slide instantly creates an identical copy right after the original." },
    { id:"p1-7", title:"Slide Background", type:"mcq",
      prompt:"To change just the background color/image/pattern of the current slide, you use:",
      options:["Format Background (Design tab)","Insert > Header & Footer","Animations tab","Slide Show > Set Up"], correct:0,
      explain:"Format Background lets you set a solid color, gradient, texture or picture fill for the slide." }
  ]
},

// ============================================================ 9
{
  id: "ppt-objects-media", app: "ppt",
  title: "Objects, Media & SmartArt",
  tagline: "Shapes, links, sound & video",
  subs: [
    { id:"p2-1", title:"Inserting Shapes & Pictures", type:"click",
      prompt:"Which Ribbon tab do you use to insert Shapes, Clip Art/Pictures, SmartArt, and Charts into a slide?",
      ribbon:"Ribbon Tabs",
      options:["Insert","View","Transitions","Slide Show"], correct:0,
      explain:"Insert tab covers Pictures, Shapes, SmartArt, Charts, Tables, Audio and Video — all your slide media." },
    { id:"p2-2", title:"SmartArt vs WordArt", type:"mcq",
      prompt:"You want to convert a bulleted list of 5 process steps into a visual flow diagram. Which feature helps?",
      options:["WordArt","Convert to SmartArt","Font Color","Slide Transition"], correct:1,
      explain:"'Convert to SmartArt' turns plain bullet text into diagrams like process flows, cycles, or hierarchies." },
    { id:"p2-3", title:"Hyperlinks & Action Buttons", type:"mcq",
      prompt:"You want clicking a shape to jump straight to Slide 10. What do you add to that shape?",
      options:["A Hyperlink / Action","A new Theme","A Text Box","A Chart"], correct:0,
      explain:"Insert > Link (Hyperlink) or Action Buttons let a click jump to another slide, file, or URL." },
    { id:"p2-4", title:"Inserting Audio", type:"truefalse",
      prompt:"True or False: You can insert an audio file to play automatically or only-on-click during a slide show.",
      correct:true,
      explain:"Audio playback options (Automatically / On Click) are set in the Playback tab after inserting audio." },
    { id:"p2-5", title:"Inserting Video", type:"mcq",
      prompt:"Which tab appears after you insert a video, letting you trim it and adjust playback/fade options?",
      options:["Playback tab (under Video Tools)","References tab","Mailings tab","Review tab"], correct:0,
      explain:"Video Tools > Playback offers Trim Video, Fade In/Out, Volume and Start options." },
    { id:"p2-6", title:"Tables in PowerPoint", type:"mcq",
      prompt:"To merge two adjacent cells in a slide's table into one, you use:",
      options:["Merge Cells (Table Tools > Layout)","Format Background","Slide Master","Animation Pane"], correct:0,
      explain:"Table Tools > Layout has Merge Cells and Split Cells, same concept as in Word." },
    { id:"p2-7", title:"Header & Footer on Slides", type:"mcq",
      prompt:"To add slide numbers and a footer date across all slides at once, which command do you use?",
      options:["Insert > Header & Footer","Design > Themes","Animations > Add Animation","Review > Spelling"], correct:0,
      explain:"Insert > Header & Footer lets you apply date, slide number, and footer text to all slides together." }
  ]
},

// ============================================================ 10
{
  id: "ppt-animation-delivery", app: "ppt",
  title: "Animation, Transitions & Delivery",
  tagline: "Bring it to life and present it",
  subs: [
    { id:"p3-1", title:"Animations vs Transitions", type:"mcq",
      prompt:"An 'Entrance' animation like Fly In applied to a bullet point is an example of:",
      options:["A Slide Transition (between slides)","An Animation (applied to an object within a slide)","A Theme","A Layout"], correct:1,
      explain:"Animations act on objects within a slide (text, shapes). Transitions act on movement between two slides." },
    { id:"p3-2", title:"Slide Transitions", type:"click",
      prompt:"Which Ribbon tab do you use to apply a 'Fade' or 'Push' effect between slides?",
      ribbon:"Ribbon Tabs",
      options:["Transitions","Animations","Insert","Design"], correct:0,
      explain:"The Transitions tab controls how one slide changes to the next during the slide show." },
    { id:"p3-3", title:"Animation Order & Timing", type:"mcq",
      prompt:"You have 3 animated bullet points but they play in the wrong order. Where do you fix the sequence?",
      options:["Animation Pane (reorder items)","Slide Sorter View","Format Background","Table Tools"], correct:0,
      explain:"The Animation Pane lists every animation in order — drag items to reorder, and set timing/duration there." },
    { id:"p3-4", title:"Starting the Slide Show", type:"fill",
      prompt:"Type the function key that starts the slide show from the very FIRST slide.",
      accepted:["f5"], hint:"A function key at the top of the keyboard.",
      explain:"F5 starts from Slide 1. Shift+F5 starts from the current slide instead." },
    { id:"p3-5", title:"Custom Slide Show", type:"mcq",
      prompt:"You want to present only Slides 1, 3 and 7 to one audience, while keeping all slides in the file for others. What do you set up?",
      options:["Custom Slide Show","Rehearse Timings","Hyperlink","New Theme"], correct:0,
      explain:"Custom Slide Show lets you build a named subset of slides to present, without deleting any slides." },
    { id:"p3-6", title:"Saving as Video/Show", type:"mcq",
      prompt:"To share your presentation as a file that auto-plays like a video, without needing PowerPoint's edit view, you Save As:",
      options:["A .pptx Presentation","A PowerPoint Show (.ppsx) or Video (.mp4)","A .txt file","A .xlsx file"], correct:1,
      explain:"Saving as a PowerPoint Show (.ppsx) or exporting as Video (.mp4) lets it play directly without opening in edit mode." },
    { id:"p3-7", title:"Proofing & Print Preview", type:"mcq",
      prompt:"Before printing handouts of your slides, where do you check spelling and preview the print layout?",
      options:["Review tab (Spelling) and File > Print (Preview)","Insert tab","Animations tab","Slide Show > Set Up Show"], correct:0,
      explain:"Review > Spelling checks text; File > Print shows a live preview with handout layout options." }
  ]
}
];

// Flat lookup helpers
const SECTION_MAP = {};
SECTIONS.forEach(s => { SECTION_MAP[s.id] = s; s.total = s.subs.length; });
