/* ==========================================================================
   HAPPY BIRTHDAY ABHAY — GIFT INTERACTION
   Minimal vanilla JS: opens the gift box, reveals the birthday content,
   turns up the celebration effects, and scrolls the user into view.
   No external libraries.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const openGiftBtn = document.getElementById('openGiftBtn');
    const giftBoxWrapper = document.getElementById('giftBoxWrapper');
    const giftBoxSection = document.getElementById('giftBox');
    const revealContent = document.getElementById('revealContent');

    if (!openGiftBtn || !giftBoxWrapper || !giftBoxSection || !revealContent) {
        return;
    }

    const LID_ANIMATION_MS = 900;
    const SECTION_FADE_MS = 700;

    let hasOpened = false;

    function openGift() {
        if (hasOpened) return;
        hasOpened = true;

        // 1. Disable the button immediately so it can't be triggered again.
        openGiftBtn.disabled = true;
        openGiftBtn.setAttribute('aria-disabled', 'true');
        openGiftBtn.classList.add('is-clicked');

        // 2. Play the gift box opening animation.
        giftBoxWrapper.classList.add('is-opening');

        // 3. Turn up the celebration effects (confetti, fireworks, balloons, sparkles).
        document.body.classList.add('celebrating');

        // 4. Once the lid has flown off, fade the gift section out and reveal the content.
        window.setTimeout(() => {
            giftBoxSection.classList.add('is-opened');
            revealContent.classList.add('is-visible');
            openGiftBtn.classList.add('is-hidden');

            // 5. Smoothly bring the revealed birthday content into view.
            window.setTimeout(() => {
                revealContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, SECTION_FADE_MS / 2);
        }, LID_ANIMATION_MS);
    }

    openGiftBtn.addEventListener('click', openGift);
});
