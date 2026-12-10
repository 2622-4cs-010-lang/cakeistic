
function CustomizeForm() {

  const handleWhatsApp = (e) => {
    e.preventDefault();

    const form = e.target;

    const size = form.size.value;
    const flavour = form.flavour.value;
    const filling = form.filling.value;
    const design = form.design.value;
    const message = form.message.value;

    // Replace with the owner's WhatsApp number
    const phone = "923001234567";

    const text = `Hello Cakeistic! I want to customize a cake.

Cake Size: ${size}
Flavour: ${flavour}
Filling: ${filling}
Design: ${design}
Message on Cake: ${message || "No message"}`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
  };

  return (
    <section className="customize-form">

      <h2>Customize Your Cake</h2>

      <p>
        Choose your preferences and tell us
        how you want your dream cake!
      </p>

      <form onSubmit={handleWhatsApp}>

        <div className="form-grid">

          <div className="form-group">
            <label>Cake Size</label>

            <select name="size" required>
              <option value="">Select Size</option>
              <option>1 Pound</option>
              <option>2 Pounds</option>
              <option>3 Pounds</option>
            </select>
          </div>

          <div className="form-group">
            <label>Flavour</label>

            <select name="flavour" required>
              <option value="">Select Flavour</option>
              <option>Chocolate</option>
              <option>Vanilla</option>
              <option>Red Velvet</option>
              <option>Strawberry</option>
            </select>
          </div>

          <div className="form-group">
            <label>Filling</label>

            <select name="filling" required>
              <option value="">Select Filling</option>
              <option>Chocolate</option>
              <option>Strawberry Cream</option>
              <option>Lotus</option>
              <option>Vanilla Cream</option>
            </select>
          </div>

          <div className="form-group">
            <label>Design</label>

            <select name="design" required>
              <option value="">Select Design</option>
              <option>Simple</option>
              <option>Floral</option>
              <option>Birthday Theme</option>
              <option>Custom Design</option>
            </select>
          </div>

        </div>

        <div className="form-group">
          <label>Message on Cake (Optional)</label>

          <input
            type="text"
            name="message"
            placeholder="e.g. Happy Birthday!"
          />
        </div>

        <button type="submit" className="whatsapp-btn">
          ☎ Customize on WhatsApp
        </button>

      </form>

    </section>
  );
}

export default CustomizeForm;
