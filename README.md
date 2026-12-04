# Personal Blog Platform

## Project Description

This project is an Interactive Personal Blog Platform built with HTML, CSS, and JavaScript. Users can create, edit, and delete blog posts. All posts are saved in localStorage so they remain available after refreshing the page.

## How to Run the Application

1. Download or clone the repository.
2. Open the project folder.
3. Open `index.html` in a web browser.

No additional setup or installation is required.

## Reflection

While building this project, I practiced using DOM manipulation, event listeners, form validation, and localStorage.

One challenge I faced was implementing the edit feature. I needed to make sure the correct post was loaded into the form and updated instead of creating a new post. I solved this by tracking the post being edited and updating that post in the array before saving it back to localStorage.

Another challenge was making sure posts stayed on the page after a refresh. I solved this by saving the posts array to localStorage and loading the saved data when the page loads.

This project helped me better understand how JavaScript can be used to create dynamic web applications.

## Known Issues or Features Not Implemented

- There is no search feature for finding posts.
- There is no category or tag system for organizing posts.
- There is no server-side database since all data is stored in localStorage.
- The application is designed for a single user and does not include user accounts or authentication.
