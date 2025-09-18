# The Planets

> **Note:** This project is a part of the Sheriyans Coding School **Three.js Domination** course.

A visually immersive web project showcasing the planets using Three.js and Tailwind CSS. This project features interactive 3D models, realistic textures, and a modern UI for exploring planetary details.

## Features
- Interactive 3D visualization of planets
- Realistic textures for Earth, Venus, and more
- Starfield background and atmospheric effects
- Responsive design using Tailwind CSS
- Organized assets for easy customization

## Technologies Used
- [Three.js](https://threejs.org/) for 3D rendering
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [PostCSS](https://postcss.org/) for CSS processing

## Project Structure
```
index.html              # Main HTML file
main.js                 # JavaScript entry point
style.css               # Custom styles
package.json            # Project metadata and scripts
postcss.config.js       # PostCSS configuration
tailwind.config.js      # Tailwind CSS configuration
public/
  stars.jpg             # Starfield background
  csilla/               # Csilla planet textures
    clouds.png
    color.png
  earth/                # Earth textures
    clouds.jpg
    map.jpg
  venus/                # Venus textures
    map.jpg
  volcanic/             # Volcanic planet textures
    color.png
```

## Getting Started
1. **Install dependencies** (if using npm):
   ```powershell
   npm install
   ```
2. **Start a local server** (e.g., with [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) or Python):
   ```powershell
   # Example with Python
   python -m http.server
   ```
3. **Open `index.html` in your browser** to view the project.

## Customization
- Add or replace textures in the `public/` folder for new planets.
- Modify `main.js` to change planet properties or add new features.
- Update styles in `style.css` or use Tailwind utility classes.

## Credits
- Planet textures from NASA and custom sources
- Starfield image from free resources

## License
This project is open source and available under the MIT License.
