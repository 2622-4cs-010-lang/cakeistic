
function CustomizeForm() {

  const handleWhatsApp = (e) => {
    e.preventDefault();

    const form = e.target;

    const size = form.size.value;
    const flavour = form.flavour.value;
    const message = form.message.value;
    const reference = form.reference.files[0];

    const phone = "923148810770";

    const text = `Hello Cakeistic! I want to customize a cake.

Cake Size: ${size}
Flavour: ${flavour}
Reference Picture: ${reference ? reference.name + " (I will attach it in WhatsApp)" : "Not provided"}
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

          {/* CAKE SIZE */}
          <div className="form-group">
            <label>Cake Size</label>

            <select name="size" required>
              <option value="">Select Size</option>
              <option>Bento</option>
              <option>1 Pound</option>
              <option>2 Pounds</option>
            </select>
          </div>

          {/* FLAVOUR */}
          <div className="form-group">
            <label>Flavour</label>

            <select name="flavour" required>
              <option value="">Select Flavour</option>
              <option>Vanilla</option>
              <option>Chocolate Fudge</option>
              <option>Pineapple</option>
              <option>Coffee</option>
            </select>
          </div>

        </div>

        {/* REFERENCE PICTURE */}
        <div className="form-group">
          <label>Upload Reference Picture (Optional)</label>

          <input
            type="file"
            name="reference"
            accept="image/*"
          />

          <small>Upload an image of the cake design you want.</small>
        </div>

        {/* MESSAGE ON CAKE */}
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
