/* Page-specific behaviour for erc.html: the task tiles open and close their description.
   They work with the mouse, a finger, and the keyboard (Tab to a tile, then Enter or Space). */
document.addEventListener('DOMContentLoaded', function () {
    var cards = document.querySelectorAll('.task-card');

    function toggle(card) {
        var wasActive = card.classList.contains('active');
        cards.forEach(function (c) {
            c.classList.remove('active');
            c.setAttribute('aria-expanded', 'false');
        });
        if (!wasActive) {
            card.classList.add('active');
            card.setAttribute('aria-expanded', 'true');
        }
    }

    cards.forEach(function (card) {
        card.addEventListener('click', function () { toggle(card); });
        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggle(card);
            }
        });
    });
});
