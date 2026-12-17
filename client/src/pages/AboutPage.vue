<template>
  <div class="about-page d-flex flex-column min-vh-100">

    <!-- Sticky Top Navbar -->
    <header class="sticky-top drip-navbar d-flex align-items-center">
      <div class="drip-container w-100 d-flex align-items-center justify-content-between gap-4">
        <router-link to="/" class="text-decoration-none d-inline-flex align-items-center gap-1">
          <span class="font-headline fs-3 text-uppercase text-dark">DRIP</span>
          <span class="drip-dot" aria-hidden="true"></span>
        </router-link>

        <nav aria-label="Primary" class="d-none d-md-flex align-items-center gap-4">
          <router-link to="/" class="drip-nav-link">Home</router-link>
          <router-link to="/products" class="drip-nav-link">Shop</router-link>
          <router-link to="/new-drops" class="drip-nav-link">New Drops</router-link>
          <router-link to="/about" class="drip-nav-link active">About</router-link>
        </nav>

        <div class="d-flex align-items-center gap-2">
          <router-link to="/products" aria-label="Search catalog" class="drip-icon-btn">
            <span class="material-symbols-outlined" aria-hidden="true">search</span>
          </router-link>
          <router-link to="/cart" aria-label="Cart" class="drip-icon-btn position-relative">
            <span class="material-symbols-outlined" aria-hidden="true">shopping_bag</span>
            <span v-if="cartCount > 0" class="drip-cart-badge">{{ cartCount }}</span>
          </router-link>
          <template v-if="isLoggedIn">
            <router-link to="/account" aria-label="My Account" class="drip-icon-btn">
              <span class="material-symbols-outlined" aria-hidden="true">person</span>
            </router-link>
            <router-link to="/logout" aria-label="Logout" class="drip-icon-btn">
              <span class="material-symbols-outlined" aria-hidden="true">logout</span>
            </router-link>
          </template>
          <router-link v-else to="/login" aria-label="Login" class="drip-icon-btn">
            <span class="material-symbols-outlined" aria-hidden="true">person</span>
          </router-link>
        </div>
      </div>
    </header>

    <main class="flex-grow-1">
      <!-- Brand Manifesto Split Section -->
      <section class="manifesto-section">
        <div class="drip-container py-5">
          <div class="row g-5 align-items-center">
            <div class="col-12 col-lg-6 d-flex flex-column gap-3">
              <div>
                <span class="drip-badge-lime">EST. 2023 • LOS ANGELES</span>
              </div>
              <h1 class="font-headline text-uppercase mb-0 about-title">
                Built For The Pavement
              </h1>
              <p class="mb-0 about-subtitle">
                DRIP started in a converted warehouse in the LA Arts District with one rule: cut heavyweight, architectural streetwear in numbered runs and never restock a silhouette once it sells out.
              </p>
              <div class="pt-2">
                <router-link to="/new-drops" class="drip-btn-accent">
                  Explore Drop 04
                </router-link>
              </div>
            </div>
            <div class="col-12 col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop"
                alt="DRIP garment studio and textile worktable"
                class="about-hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Studio Specs Strip -->
      <section class="specs-strip">
        <div class="drip-container py-4">
          <div class="row g-4 text-start">
            <div class="col-6 col-md-3">
              <p class="font-headline font-mono-drip mb-0 spec-number">400 GSM</p>
              <p class="drip-mono-sm mb-0 spec-label">CUSTOM MILLED FLEECE</p>
            </div>
            <div class="col-6 col-md-3">
              <p class="font-headline font-mono-drip mb-0 spec-number">300</p>
              <p class="drip-mono-sm mb-0 spec-label">UNITS PER DROP</p>
            </div>
            <div class="col-6 col-md-3">
              <p class="font-headline font-mono-drip mb-0 spec-number">0%</p>
              <p class="drip-mono-sm mb-0 spec-label">SEASONAL RESTOCKS</p>
            </div>
            <div class="col-6 col-md-3">
              <p class="font-headline font-mono-drip mb-0 spec-number">DTLA</p>
              <p class="drip-mono-sm mb-0 spec-label">DESIGN &amp; CUTTING STUDIO</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Craft & Construction Pillars -->
      <section class="drip-container py-5">
        <div class="pb-3 mb-4 section-header-border">
          <p class="drip-mono-sm mb-1 about-meta">CONSTRUCTION STANDARDS</p>
          <h2 class="font-headline text-uppercase mb-0 section-title">How We Build It</h2>
        </div>
        <div class="row g-4">
          <div class="col-12 col-md-4">
            <div class="drip-card p-4 h-100 d-flex flex-column gap-2">
              <span class="material-symbols-outlined icon-lg" aria-hidden="true">texture</span>
              <h3 class="fw-bold mb-0 pillar-title">Heavyweight Textiles</h3>
              <p class="mb-0 pillar-text">
                Every hoodie and tee is cut from dense ring-spun cotton milled to hold a boxy, structured drape wash after wash.
              </p>
            </div>
          </div>
          <div class="col-12 col-md-4">
            <div class="drip-card p-4 h-100 d-flex flex-column gap-2">
              <span class="material-symbols-outlined icon-lg" aria-hidden="true">precision_manufacturing</span>
              <h3 class="fw-bold mb-0 pillar-title">Reinforced Hardware</h3>
              <p class="mb-0 pillar-text">
                Two-way YKK metal zippers, bar-tacked cargo seams, and water-repellent ripstop weaves built for daily concrete wear.
              </p>
            </div>
          </div>
          <div class="col-12 col-md-4">
            <div class="drip-card p-4 h-100 d-flex flex-column gap-2">
              <span class="material-symbols-outlined icon-lg" aria-hidden="true">confirmation_number</span>
              <h3 class="fw-bold mb-0 pillar-title">Numbered Archive</h3>
              <p class="mb-0 pillar-text">
                Each garment carries a woven drop tag. Once a capsule closes, patterns are retired to the DRIP archive.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Flagship Studio Location -->
      <section class="drip-container pb-5">
        <div class="drip-card p-4 p-md-5">
          <div class="row g-4 align-items-center">
            <div class="col-12 d-flex flex-column gap-2">
              <p class="drip-mono-sm mb-0 about-meta">FLAGSHIP &amp; SHOWROOM</p>
              <h2 class="font-headline text-uppercase mb-1 flagship-title">777 S Alameda St, DTLA</h2>
              <p class="mb-2 flagship-text">
                Try on Drop 04 pieces in person, pick up online orders same-day, or browse past archive garments at our Arts District space.
              </p>
              <div class="drip-mono-sm d-flex flex-column gap-1 pt-1">
                <span>THU – SUN: 12:00 PM – 8:00 PM</span>
                <a href="mailto:studio@dripwear.com" class="about-meta about-email">STUDIO@DRIPWEAR.COM</a>
              </div>
            </div>
          </div>

          <!-- Map -->
          <div class="mt-4">
            <iframe
              class="about-map"
              title="Map to the DRIP flagship in Los Angeles, California"
              src="https://maps.google.com/maps?q=777%20S%20Alameda%20St%2C%20Los%20Angeles%2C%20CA%2090021&z=16&output=embed"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            ></iframe>
            <a
              href="https://www.google.com/maps/search/?api=1&query=777+S+Alameda+St,+Los+Angeles,+CA+90021"
              target="_blank"
              rel="noopener"
              class="drip-mono-sm about-map-link d-inline-flex align-items-center gap-1 mt-2"
            >
              OPEN IN GOOGLE MAPS
              <span class="material-symbols-outlined" aria-hidden="true">arrow_outward</span>
            </a>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="drip-footer mt-auto py-5">
      <div class="drip-container">
        <div class="row g-4">
          <div class="col-12 col-md-6 d-flex flex-column gap-2">
            <div class="d-flex align-items-center gap-2">
              <span class="font-headline fs-3 text-uppercase">DRIP</span>
              <span class="drip-dot" aria-hidden="true"></span>
            </div>
            <p class="mb-0 footer-muted">
              Small-batch urban streetwear. Designed in Los Angeles.
            </p>
          </div>
          <div class="col-12 col-md-6 d-flex flex-column gap-2 align-items-md-end">
            <h3 class="drip-label mb-1">Quick Links</h3>
            <router-link to="/account" class="footer-link">My Account</router-link>
            <router-link to="/orders" class="footer-link">My Orders</router-link>
            <router-link to="/products" class="footer-link">Products</router-link>
          </div>
        </div>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useCartStore } from '@/stores/cart';

const cartStore = useCartStore();

const isLoggedIn = computed(() => !!localStorage.getItem('token'));
const cartCount = computed(() =>
  cartStore.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0
);

onMounted(async () => {
  if (isLoggedIn.value) {
    await cartStore.fetchCart();
  }
});
</script>