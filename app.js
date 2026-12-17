const header = document.querySelector('.header');
const toggle = document.querySelector('.toggle');
const menu = document.querySelector('#menu');
const gallery = document.querySelector('#gallery');
const galleryButton = document.querySelector('#open-gallery');

function setMenu(open) {
  header.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => {
  const open = !header.classList.contains('open');
  setMenu(open);
  if (open) menu.querySelector('a').focus();
});
document.addEventListener('click', (event) => {
  if (!toggle.contains(event.target)) setMenu(false);
});
header.addEventListener('focusout', (event) => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

const photos = [...document.querySelectorAll('.photos img')];
const mainPhoto = gallery.querySelector('#photo');
const thumbnails = gallery.querySelector('.thumbnails');
const controls = document.querySelector('.controls');
const count = (number) => String(number).padStart(2, '0');
let current = 0;

photos.forEach((photo, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', photo.alt);
  const preview = new Image();
  preview.alt = '';
  preview.src = photo.src;
  button.append(preview);
  button.addEventListener('click', () => showPhoto(index));
  thumbnails.append(button);
});

function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  const selected = photos[current];
  photos.forEach((photo, i) => {
    photo.classList.toggle('active', i === current);
    photo.setAttribute('aria-hidden', String(i !== current));
    const button = thumbnails.children[i];
    if (i === current) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });
  controls.querySelector('.current').textContent = count(current + 1);
  controls.style.setProperty('--progress', ((current + 1) / photos.length * 100) + '%');
  mainPhoto.src = selected.src;
  mainPhoto.alt = selected.alt;
  const region = gallery.open ? gallery : controls;
  region.querySelector('.sr-only').textContent = (current + 1) + ' de ' + photos.length + '. ' + selected.alt;
}

controls.querySelector('.total').textContent = count(photos.length);
showPhoto(0);

for (const region of [controls, gallery]) {
  region.querySelector('.prev').addEventListener('click', () => showPhoto(current - 1));
  region.querySelector('.next').addEventListener('click', () => showPhoto(current + 1));
  region.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
    if (event.key === 'ArrowRight') showPhoto(current + 1);
  });
}

galleryButton.addEventListener('click', () => gallery.showModal());
gallery.addEventListener('click', (event) => {
  if (event.target === gallery) gallery.close();
});
gallery.addEventListener('close', () => {
  if (toggle.offsetWidth) toggle.focus();
});
