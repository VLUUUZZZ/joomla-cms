/**
 * @copyright   (C) 2026 Open Source Matters, Inc. <https://www.joomla.org>
 * @license     GNU General Public License version 2 or later; see LICENSE.txt
 */

document.querySelectorAll('[data-submit-task]').forEach((button) => {
  button.addEventListener('click', () => Joomla.submitbutton(button.dataset.submitTask));
});
