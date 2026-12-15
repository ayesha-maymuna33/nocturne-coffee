import { useState } from "react";

const menu = [
  {
    name: "Midnight Espresso",
    note: "Dark chocolate · burnt caramel",
    price: "4.50",
    image: "/images/menu/midnight-espresso.png",
  },
  {
    name: "Ember Flat White",
    note: "Double ristretto · velvet milk",
    price: "5.75",
    image: "/images/menu/ember-flat-white.png",
  },
  {
    name: "Orange Bloom Cold Brew",
    note: "18-hour steep · orange blossom",
    price: "6.25",
    image: "/images/menu/orange-cold-brew.png",
  },
  {
    name: "Black Sesame Cortado",
    note: "Toasted sesame · brown sugar",
    price: "5.50",
    image: "/images/menu/black-sesame-cortado.png",
  },
];

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [quantities, setQuantities] = useState([1, 0, 0, 0]);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const itemCount = quantities.reduce((total, quantity) => total + quantity, 0);
  const subtotal = quantities.reduce(
    (total, quantity, index) => total + quantity * Number(menu[index].price),
    0,
  );

  const changeQuantity = (index: number, change: number) => {
    setOrderPlaced(false);
    setQuantities((current) =>
      current.map((quantity, itemIndex) =>
        itemIndex === index ? Math.max(0, quantity + change) : quantity,
      ),
    );
  };

  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-noise" aria-hidden="true" />

        <header className="site-header">
          <a href="#home" className="wordmark" aria-label="Nocturne Coffee home">
            <span className="brand-mark">N</span>
            <span>NOCTURNE</span>
          </a>

          <nav
            className={menuOpen ? "nav-links is-open" : "nav-links"}
            aria-label="Main navigation"
          >
            <a href="#story" onClick={() => setMenuOpen(false)}>
              Our story
            </a>
            <a href="#menu" onClick={() => setMenuOpen(false)}>
              Menu
            </a>
            <a href="#visit" onClick={() => setMenuOpen(false)}>
              Visit
            </a>
            <a className="nav-order" href="#order" onClick={() => setMenuOpen(false)}>
              Order ahead
            </a>
          </nav>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </header>

        <div className="hero-content">
          <p className="eyebrow">
            <span />
            Portland · Oregon
          </p>
          <h1>
            Coffee,
            <br />
            <em>after dark.</em>
          </h1>
          <p className="hero-copy">
            Small-batch coffee, slow mornings, and a little mystery. Roasted under moonlight, poured
            with intention.
          </p>
          <a className="text-link" href="#menu">
            Explore the menu
            <ArrowUpRight />
          </a>
        </div>

        <div className="hero-edition" aria-hidden="true">
          <span>EST.</span>
          <strong>MMXXIV</strong>
          <span>PDX</span>
        </div>

        <div className="hero-bottom">
          <p>Open daily · 7am—9pm</p>
          <a href="#story" className="scroll-cue" aria-label="Scroll to our story">
            <span>Scroll to discover</span>
            <span className="scroll-line" />
          </a>
          <p className="batch">Roasted in house · Batch № 042</p>
        </div>
      </section>

      <div className="ritual-strip" aria-label="Our coffee values">
        <span>Single origin</span>
        <i />
        <span>Roasted nightly</span>
        <i />
        <span>Poured slowly</span>
        <i />
        <span>Always intentional</span>
      </div>

      <section className="story-section" id="story">
        <div className="section-label">
          <span>01</span>
          Our ritual
        </div>
        <div className="story-copy">
          <p className="story-kicker">There is beauty in the in-between.</p>
          <h2>
            We make coffee for the
            <br />
            <em>unhurried moments.</em>
          </h2>
          <div className="story-detail">
            <p>
              Every bean is sourced with care, roasted in small batches, and served at its most
              expressive. No shortcuts. No noise. Just an honest cup, made slowly.
            </p>
            <a className="text-link dark-link" href="#visit">
              Our approach
              <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="roast-stamp" aria-label="Roasted nightly in Portland">
          <span>ROASTED NIGHTLY · PORTLAND ·</span>
          <strong>N</strong>
        </div>
      </section>

      <section className="editorial-break" aria-label="The Nocturne experience">
        <figure className="editorial-image editorial-image-main">
          <img
            src="/images/menu/ember-flat-white.png"
            alt="A flat white served at Nocturne Coffee"
            loading="lazy"
          />
          <figcaption>
            <span>01 · The first pour</span>
            Hawthorne · 7:04am
          </figcaption>
        </figure>

        <div className="editorial-quote">
          <span className="quote-mark" aria-hidden="true">
            “
          </span>
          <blockquote>
            Not everything needs to be rushed. Some things are better when they take their time.
          </blockquote>
          <span className="quote-rule" />
          <p>Our philosophy</p>
        </div>

        <figure className="editorial-image editorial-image-small">
          <img
            src="/images/menu/orange-cold-brew.png"
            alt="Orange blossom cold brew at the coffee bar"
            loading="lazy"
          />
          <figcaption>
            <span>02 · After hours</span>
            Hawthorne · 8:42pm
          </figcaption>
        </figure>
      </section>

      <section className="menu-section" id="menu">
        <div className="menu-heading">
          <div className="section-label light-label">
            <span>02</span>
            From the bar
          </div>
          <h2>
            Nightly
            <br />
            <em>favorites.</em>
          </h2>
        </div>
        <div className="menu-list">
          {menu.map((item, index) => (
            <article className="menu-item" key={item.name}>
              <div className="menu-image-wrap">
                <img src={item.image} alt={item.name} loading="lazy" />
                <span className="item-number">0{index + 1}</span>
              </div>
              <div className="menu-info">
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.note}</p>
                </div>
                <span className="price">${item.price}</span>
              </div>
            </article>
          ))}
          <a className="full-menu-link" href="#order">
            Start an order
            <ArrowUpRight />
          </a>
        </div>
      </section>

      <section className="order-section" id="order">
        <div className="order-intro">
          <div className="section-label">
            <span>03</span>
            Order ahead
          </div>
          <h2>
            Your ritual,
            <br />
            <em>ready when you are.</em>
          </h2>
          <p>
            Choose your favorites and we’ll have them waiting at the bar. Every order is made fresh
            for your arrival.
          </p>
          <div className="pickup-note">
            <span className="pulse" />
            Pickup available until 8:30pm
          </div>
        </div>

        <div className="order-card">
          <div className="order-card-head">
            <div>
              <span>Your order</span>
              <p>{itemCount === 1 ? "1 item" : `${itemCount} items`}</p>
            </div>
            <span className="order-number">№ 043</span>
          </div>

          <div className="order-items">
            {menu.map((item, index) => (
              <div className="order-item" key={item.name}>
                <div>
                  <h3>{item.name}</h3>
                  <p>${item.price}</p>
                </div>
                <div className="quantity" aria-label={`Quantity for ${item.name}`}>
                  <button
                    type="button"
                    onClick={() => changeQuantity(index, -1)}
                    disabled={quantities[index] === 0}
                    aria-label={`Remove one ${item.name}`}
                  >
                    −
                  </button>
                  <span aria-live="polite">{quantities[index]}</span>
                  <button
                    type="button"
                    onClick={() => changeQuantity(index, 1)}
                    aria-label={`Add one ${item.name}`}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          <label className="pickup-select">
            <span>Pickup time</span>
            <select onChange={() => setOrderPlaced(false)}>
              <option>As soon as possible · 15 min</option>
              <option>In 30 minutes</option>
              <option>In 45 minutes</option>
              <option>In 1 hour</option>
            </select>
          </label>

          <div className="order-total">
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>

          <button
            className="order-button"
            type="button"
            disabled={itemCount === 0}
            onClick={() => setOrderPlaced(true)}
          >
            <span>{orderPlaced ? "Order received" : "Place pickup order"}</span>
            {!orderPlaced && <ArrowUpRight />}
          </button>
          {orderPlaced && (
            <p className="order-confirmation" role="status">
              Thank you. Your coffee will be ready at the bar in about 15 minutes.{" "}
              <a href="#tracking">Track your order</a>
            </p>
          )}
        </div>
      </section>

      <section
        className={orderPlaced ? "tracking-section is-active" : "tracking-section"}
        id="tracking"
      >
        <div className="tracking-copy">
          <div className="section-label light-label">
            <span>Live</span>
            Order tracking
          </div>
          <p className="tracking-eyebrow">{orderPlaced ? "Order № 043" : "Pickup destination"}</p>
          <h2>
            {orderPlaced ? (
              <>
                Your coffee is
                <br />
                <em>being prepared.</em>
              </>
            ) : (
              <>
                Know exactly
                <br />
                <em>where to go.</em>
              </>
            )}
          </h2>

          <div className="tracking-status">
            <div className="status-marker">
              <span />
            </div>
            <div>
              <span className="status-label">
                {orderPlaced ? "In progress" : "No active order"}
              </span>
              <strong>
                {orderPlaced
                  ? "Baristas are working on your order"
                  : "Place an order to begin tracking"}
              </strong>
              <p>
                {orderPlaced
                  ? "Estimated ready time · 15 minutes"
                  : "Your pickup status will appear here"}
              </p>
            </div>
          </div>

          <div className="tracking-steps" aria-label="Order progress">
            <span className={orderPlaced ? "complete" : ""}>Received</span>
            <span className={orderPlaced ? "current" : ""}>Preparing</span>
            <span>Ready</span>
          </div>
        </div>

        <div className="map-wrap">
          <iframe
            title="Map showing Nocturne Coffee pickup location"
            src="https://www.google.com/maps?q=824+SE+Hawthorne+Blvd,+Portland,+Oregon&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="map-location-card">
            <span className="map-pin" aria-hidden="true">
              <span />
            </span>
            <div>
              <strong>{orderPlaced ? "Your order is here" : "Pickup here"}</strong>
              <p>Nocturne · 824 SE Hawthorne</p>
            </div>
            <a
              href="https://maps.google.com/?q=824+SE+Hawthorne+Blvd,+Portland,+Oregon"
              target="_blank"
              rel="noreferrer"
              aria-label="Open pickup location in Google Maps"
            >
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      <section className="visit-section" id="visit">
        <div>
          <div className="section-label">
            <span>04</span>
            Come by
          </div>
          <h2>
            Find us in the
            <br />
            <em>evening glow.</em>
          </h2>
        </div>
        <div className="visit-details">
          <div>
            <p className="detail-label">Nocturne Coffee</p>
            <p>824 SE Hawthorne Blvd</p>
            <p>Portland, Oregon</p>
          </div>
          <div>
            <p className="detail-label">Hours</p>
            <p>Monday—Sunday</p>
            <p>7am—9pm</p>
          </div>
          <a
            className="circle-link"
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Get directions"
          >
            <ArrowUpRight />
            <span>Directions</span>
          </a>
        </div>
      </section>

      <footer>
        <a href="#home" className="footer-brand">
          NOCTURNE
        </a>
        <p>Specialty coffee for slow living.</p>
        <div>
          <a href="#menu">Instagram</a>
          <a href="#visit">Contact</a>
        </div>
      </footer>
    </main>
  );
}
