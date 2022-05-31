window.addEventListener("load", function() {
    console.log('load: ');
    // checks URL to see if "back to root" caret should be visible
    const checkCaretVisibility = () => {
        const caret = document.getElementsByClassName('fitko-navbar-icon--back')[0];
        if (window.location.pathname === '/' && !caret.classList.contains('hidden')) {
            caret.classList.add('hidden');
        } else if (window.location.pathname !== '/' && caret.classList.contains('hidden')) {
            caret.classList.remove('hidden');
        }
    };

    this.setInterval(checkCaretVisibility, 100);
});
