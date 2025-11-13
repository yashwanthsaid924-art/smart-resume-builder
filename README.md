# 🚀 Smart Resume Builder

A modern, interactive resume builder web application that allows users to create professional resumes step-by-step, with auto-save functionality, live preview, and PDF download capabilities.

## ✨ Features

### 📋 7-Step Wizard Flow
- **Step 1:** Personal Information (Name, Email, Phone, Address, LinkedIn, Photo)
- **Step 2:** Education (Degree, Institution, Year) - Add Multiple Entries
- **Step 3:** Work Experience (Company, Role, Duration, Description) - Add Multiple Entries
- **Step 4:** Skills (Comma-separated, displayed as badges)
- **Step 5:** Projects (Title, Description, Tools) - Add Multiple Entries
- **Step 6:** Achievements & Certifications
- **Step 7:** Declaration & Date

### 💾 Auto-Save with LocalStorage
- All data is automatically saved as you type
- Data persists across browser sessions
- No server required - everything stored locally

### 👁️ Modern Two-Column Preview
- **Left Column:** Profile photo, contact info, and skills
- **Right Column:** Name, education, work experience, projects, achievements, and declaration
- Responsive design - stacks on mobile devices

### 🖨️ Print & PDF Export
- Native browser print dialog (Ctrl+P or Cmd+P)
- Export directly to PDF
- Print-friendly styling with hidden buttons

### 🎨 User-Friendly Interface
- Progress bar showing completion status
- Smooth animations and transitions
- Responsive design for desktop and mobile
- Dark mode support (via system preferences)
- Professional gradient backgrounds

### 🗑️ Data Management
- "Clear All Data" button for complete reset
- Confirmation dialogs to prevent accidental deletion
- One-click data restoration from LocalStorage

## 🛠️ Technology Stack

- **HTML5** - Semantic markup and form elements
- **CSS3** - Modern styling with Flexbox/Grid, animations, and gradients
- **Vanilla JavaScript** - No dependencies, lightweight and fast
- **LocalStorage API** - For data persistence

## 📁 Project Structure

```
smart-resume-builder/
├── index.html          # Main HTML structure
├── style.css           # All styling and responsive design
├── script.js           # Business logic and interactions
└── README.md          # This file
```

## 🚀 Getting Started

### Installation
1. Clone or download this repository
2. No installation or build process needed!

### Running Locally
1. Open `index.html` in any modern web browser
2. Click "Build My Resume" to start
3. Fill in each section step by step
4. Data auto-saves to your browser's LocalStorage
5. Click "Preview Resume" to see the final result
6. Use "Print / Download PDF" to export

### Using on Mobile
- Fully responsive design
- All features work on smartphones and tablets
- Touch-friendly interface

## 🌐 Deployment to Vercel

### Option 1: Using GitHub
1. Push this repository to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Select your repository
5. Framework preset: "Other"
6. Click "Deploy"
7. Your app will be live at `https://your-project-name.vercel.app`

### Option 2: Direct Upload
1. Visit https://vercel.com
2. Click "New Project"
3. Select "Upload"
4. Upload this folder
5. Wait for deployment to complete

### Option 3: Using Vercel CLI
```bash
npm install -g vercel
vercel
```

## 💡 How It Works

### Data Flow
1. **Input** → User fills form fields
2. **Auto-Save** → JavaScript automatically saves to LocalStorage on every input change
3. **Restore** → On page reload, data is automatically restored from LocalStorage
4. **Preview** → All data is pulled from LocalStorage and rendered in a professional format
5. **Export** → User can print or save as PDF using browser's native print dialog

### Key Functions
- `startWizard()` - Initialize wizard and show first step
- `nextStep() / previousStep()` - Navigate between steps
- `autoSave()` - Save form data to LocalStorage
- `restoreData()` - Restore data from LocalStorage on page load
- `renderPreview()` - Generate professional resume preview
- `showPreview() / hidePreview()` - Toggle between edit and preview modes

## 🔒 Security Features

- **XSS Protection** - All user input is HTML-escaped before rendering
- **Error Handling** - Try-catch blocks prevent app crashes
- **Input Validation** - Graceful handling of missing or invalid data
- **No Backend** - No data sent to servers, completely private

## 📱 Browser Compatibility

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `style.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --success-color: #10b981;
    --danger-color: #ef4444;
}
```

### Modifying Sections
Add or remove steps by:
1. Adding/removing `<section class="wizard-step" data-step="X">` in HTML
2. Updating `TOTAL_STEPS` in JavaScript
3. Adding corresponding form fields

### Adding New Fields
1. Add input field in HTML with unique `id`
2. Add to `autoSave()` function in JavaScript
3. Add to `restoreData()` function in JavaScript
4. Add to `renderPreview()` function if needed

## ⚙️ Configuration

### Set Default Declaration Text
Edit in `index.html` (Step 7):
```html
<textarea id="declaration" class="form-control" rows="6" oninput="autoSave()">
Your default text here
</textarea>
```

### Customize Placeholder Text
Search for `placeholder="..."` in HTML and modify as needed.

### Adjust Form Layout
Modify the `.form-group`, `.wizard-step`, and `.resume-container` CSS classes.

## 📊 LocalStorage Structure

Resume data is stored as JSON with this structure:
```javascript
{
  "personal": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1 (555) 123-4567",
    "address": "New York, USA",
    "linkedin": "https://linkedin.com/in/johndoe",
    "photoUrl": "https://example.com/photo.jpg"
  },
  "education": [
    {
      "id": 1234567890,
      "degree": "B.Sc. Computer Science",
      "institution": "MIT",
      "year": "2020 - 2022"
    }
  ],
  "work": [...],
  "skills": "JavaScript, React, Node.js",
  "projects": [...],
  "achievements": "Achieved XYZ...",
  "declaration": {
    "text": "I hereby declare...",
    "date": "2025-11-13"
  }
}
```

## 🧹 Clearing Data

**To clear all saved data:**
1. Click the "🗑️ Clear All Data" button in preview mode
2. Or manually: Open browser DevTools (F12) → Application → LocalStorage → Delete `resumeData` entry

## 🐛 Troubleshooting

### Data Not Saving?
- Check if LocalStorage is enabled in your browser
- Try clearing browser cache
- Check browser console for errors (F12 → Console)

### Images Not Loading?
- Ensure the image URL is valid and publicly accessible
- CORS issues may prevent some images from loading
- Use direct image URLs, not download links

### Print Not Working?
- Make sure pop-ups aren't blocked
- Use Ctrl+P (Windows) or Cmd+P (Mac) instead of the button
- Try a different browser

### Data Lost After Update?
- If you update files, clear browser cache first
- LocalStorage data is separate from HTML/CSS/JS files

## 📈 Performance

- **Zero Dependencies** - No npm packages to install
- **Lightweight** - All files combined are < 100KB
- **Fast Loading** - No server requests needed
- **Instant Auto-Save** - All saves happen instantly in browser

## 🚀 Roadmap

Future enhancements could include:
- ☐ Multiple resume templates
- ☐ Built-in PDF generation
- ☐ Cloud backup & sync
- ☐ Resume versioning
- ☐ Export to different formats (.docx, .txt)
- ☐ Color theme selection
- ☐ Resume sharing link
- ☐ Form validation rules
- ☐ Spelling & grammar checker

## 📝 License

Free to use and modify for personal and commercial projects.

## 🤝 Contributing

Found a bug or want to improve? Feel free to:
1. Report issues
2. Suggest improvements
3. Fork and enhance
4. Share your feedback

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section above
2. Open browser DevTools (F12) and check Console for errors
3. Try clearing browser cache and reloading
4. Test in a different browser

## ✅ Checklist Before Deploying

- [ ] All steps fill in correctly
- [ ] Auto-save works (type something and refresh)
- [ ] Preview shows all data properly formatted
- [ ] Print/PDF exports look good
- [ ] Mobile view is responsive
- [ ] No console errors (F12)
- [ ] Clear All Data button works
- [ ] Images load correctly (if using photo URL)

## 🎉 You're Ready!

Your Smart Resume Builder is ready to use! Deploy it to Vercel and start building resumes today.

---

**Made with ❤️ for job seekers everywhere**
