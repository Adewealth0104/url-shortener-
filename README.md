
I started with the HTML first so I could have the main sections of the page ready before styling anything. I created the navbar, hero section, link shortening form, statistics cards, boost section, and footer.

After that, I used CSS and Bootstrap to style the page and make it responsive on both mobile and desktop screens.

For the JavaScript part, I worked on the form functionality. I added validation so the user gets an error message if the input is empty or if the link is not valid.

I also used `e.preventDefault()` so the page does not reload when the form is submitted.

To shorten the links, I used the TinyURL API with `fetch()`. When the shortened link is returned, it gets added to the page together with the original link.

I used localStorage as well so the links stay on the page even after refreshing the browser.

Lastly, I added the copy button feature so users can copy shortened links easily.