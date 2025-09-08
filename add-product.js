// $(document).ready(function () {
//   let variants = [];
//   let editIndex = -1; // track if editing
//   let isProcessing = false; // prevent double execution on save

//   function renderVariantCards() {
//   $(".variant-cards").empty();

//   variants.forEach((variant, index) => {
//     // build a string of all attributes
//     const attrString = variant.attributes
//       .map(a => `ID: ${a.attributeId}, Value: ${a.attributeValueId}`)
//       .join(" | ");

//     const card = $(`
//       <div class="variant-card" style="border:1px solid #ccc; padding:12px; margin:6px 0; border-radius:6px; width:100%; background:#f9f9f9;">
//         <div><b>Attributes:</b> ${attrString}</div>
//         <div><b>SKU:</b> ${variant.sku}</div>
//         <div><b>Price:</b> $${variant.price.toFixed(2)}</div>
//         <div><b>Stock:</b> ${variant.stock}</div>
//         <div style="margin-top:6px;">
//           <button class="edit-btn" data-index="${index}" 
//             style="margin-right:6px; background:#3498db; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer;">
//             Edit
//           </button>
//           <button class="remove-btn" data-index="${index}" 
//             style="background:#e74c3c; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer;">
//             Remove
//           </button>
//         </div>
//       </div>
//     `);
//     $(".variant-cards").append(card);
//   });

//   // update hidden input with full array
//   $("[data-testid='variantHiddenInput']").val(JSON.stringify(variants));
// }
 

//   // Save (Add / Update) variant
//   $("[data-testid='vrntaddbtn']").on("click", function (e) {
//     e.preventDefault();

//     if (isProcessing) return; // stop double execution
//     isProcessing = true;

//     const attid = $("[data-testid='attid']").val();
//     const attvalid = $("[data-testid='attvalid']").val();
//     const sku = $("[data-testid='skuInput']").val().trim();
//     const price = $("[data-testid='priceInput']").val().trim();
//     const stock = $("[data-testid='stockInput']").val().trim();

//     if (!attid || !attvalid || !sku || !price || !stock) {
//       alert("Please fill all fields before saving");
//       isProcessing = false;
//       return;
//     }

//     const newVariant = {
//       sku: sku,
//       price: parseFloat(price),
//       stock: parseInt(stock, 10),
//       attributes: [
//         {
//           attributeId: parseInt(attid, 10),
//           attributeValueId: parseInt(attvalid, 10)
//         }
//       ]
//     };

//     if (editIndex === -1) {
//       // add new
//       variants.push(newVariant);
//     } else {
//       // update existing
//       variants[editIndex] = newVariant;
//       editIndex = -1;
//       $("[data-testid='vrntaddbtn']").text("Save Variant");
//     }

//     renderVariantCards();

//     // clear fields
//     $("[data-testid='attid']").val("");
//     $("[data-testid='attvalid']").val("");
//     $("[data-testid='skuInput']").val("");
//     $("[data-testid='priceInput']").val("");
//     $("[data-testid='stockInput']").val("");

//     isProcessing = false; // reset lock
//   });

//   // Edit variant (⚡ no lock needed here)
//   $(".variant-cards").on("click", ".edit-btn", function () {
//     const index = $(this).data("index");
//     const variant = variants[index];

//     $("[data-testid='attid']").val(variant.attributes[0].attributeId);
//     $("[data-testid='attvalid']").val(variant.attributes[0].attributeValueId);
//     $("[data-testid='skuInput']").val(variant.sku);
//     $("[data-testid='priceInput']").val(variant.price);
//     $("[data-testid='stockInput']").val(variant.stock);

//     editIndex = index;
//     $("[data-testid='vrntaddbtn']").text("Update Variant");
//   });

//   // Remove variant (⚡ no lock needed here either)
//   $(".variant-cards").on("click", ".remove-btn", function () {
//     const index = $(this).data("index");
//     variants.splice(index, 1);
//     renderVariantCards();
//   });
// });

$(document).ready(function () {
  let variants = [];
  let editIndex = -1;
  let isProcessing = false;
  let attributesTemp = []; // hold multiple attributes before saving variant

  // Render all variants
  function renderVariantCards() {
  $(".variant-cards").empty();

  variants.forEach((variant, index) => {
    const attrString = variant.attributes
      .map(a => `<span class="attr-pill">ID:${a.attributeId} → ${a.attributeValueId}</span>`)
      .join(" ");

    const card = $(`
      <div class="variant-card">
        <div class="variant-header">
          <span class="variant-sku">${variant.sku}</span>
          <div>
            <button class="edit-btn" data-index="${index}">✏️ Edit</button>
            <button class="remove-btn" data-index="${index}">🗑 Remove</button>
          </div>
        </div>
        
        <div class="variant-body">
          <p><b>${variant.name}</b></p>
          <p>${attrString}</p>
          <p><b>Price:</b> $${variant.price.toFixed(2)} | <b>Stock:</b> ${variant.stock}</p>
          <p><b>Barcode:</b> ${variant.barcode} | <b>Weight:</b> ${variant.weight}</p>
          <p><b>Dimensions:</b> ${variant.dimensions}</p>
          <p><b>Status:</b> <span class="status ${variant.isActive ? "isActive" : "inactive"}">
            ${variant.isActive ? "isActive" : "Inactive"}
          </span></p>
          <div class="image-list">
            ${variant.variantImages.map(img => `<img src="${img}" alt="img" />`).join("")}
          </div>
        </div>
      </div>
    `);
    $(".variant-cards").append(card);
  });

  $("[data-testid='variantHiddenInput']").val(JSON.stringify(variants));
}


  // Render selected attributes before saving
  function renderAttributes() {
    $(".selected-attributes").remove();
    if (attributesTemp.length === 0) return;

    let html = `<div class="selected-attributes" style="margin:8px 0; padding:8px; border:1px dashed #aaa; border-radius:4px;">`;
    attributesTemp.forEach((a, i) => {
      html += `<div>Attribute ${i + 1}: ID ${a.attributeId} → Value ${a.attributeValueId} 
        <button class="remove-attr-btn" data-index="${i}" style="margin-left:10px; background:#f39c12; border:none; padding:2px 6px; border-radius:3px; cursor:pointer; color:#fff;">X</button>
      </div>`;
    });
    html += `</div>`;
    $("[data-testid='addmulipleattr']").after(html);
  }

  // Add Attribute Button
  $("[data-testid='addmulipleattr']").on("click", function (e) {
    e.preventDefault();
    const attid = $("[data-testid='attid']").val();
    const attvalid = $("[data-testid='attvalid']").val();

    if (!attid || !attvalid) {
      alert("Select both attribute and value");
      return;
    }

    attributesTemp.push({
      attributeId: parseInt(attid, 10),
      attributeValueId: parseInt(attvalid, 10)
    });

    renderAttributes();
    $("[data-testid='attid']").val("");
    $("[data-testid='attvalid']").val("");
  });

  // Remove Attribute
  $(document).on("click", ".remove-attr-btn", function () {
    const index = $(this).data("index");
    attributesTemp.splice(index, 1);
    renderAttributes();
  });

  // Save Variant
  $("[data-testid='vrntaddbtn']").on("click", function (e) {
    e.preventDefault();
    if (isProcessing) return;
    isProcessing = true;

    const sku = $("[data-testid='skuInput']").val().trim();
    const name = $("[data-testid='nameInput']").val().trim();
    const dimensions = $("[data-testid='dimensionsInput']").val().trim();
    const price = $("[data-testid='priceInput']").val().trim();
    const stock = $("[data-testid='stockInput']").val().trim();
    const barcode = $("[data-testid='barcodeInput']").val().trim();
    const weight = $("[data-testid='weightInput']").val().trim();
    const variantImages = $("[data-testid='imagesInput']").val().trim().split(",");
    const isActive = $("[data-testid='activeInput']").is(":checked");

    if (!sku || !name || !price || !stock) {
      alert("Please fill required fields");
      isProcessing = false;
      return;
    }

    const newVariant = {
      sku,
      name,
      price: parseFloat(price),
      stock: parseInt(stock, 10),
      dimensions,
      isActive,
      barcode,
      weight,
      variantImages,
      attributes: [...attributesTemp] // multiple attributes collected
    };

    if (editIndex === -1) {
      variants.push(newVariant);
    } else {
      variants[editIndex] = newVariant;
      editIndex = -1;
      $("[data-testid='vrntaddbtn']").text("Save Variant");
    }

    renderVariantCards();

    // Reset form + attributes
    attributesTemp = [];
    renderAttributes();
    $("[data-testid='skuInput'], [data-testid='nameInput'], [data-testid='dimensionsInput'], [data-testid='priceInput'], [data-testid='stockInput'], [data-testid='barcodeInput'], [data-testid='weightInput'], [data-testid='imagesInput']").val("");
    $("[data-testid='activeInput']").prop("checked", false);

    isProcessing = false;
  });

  // Edit Variant
  $(".variant-cards").on("click", ".edit-btn", function () {
    const index = $(this).data("index");
    const variant = variants[index];

    $("[data-testid='skuInput']").val(variant.sku);
    $("[data-testid='nameInput']").val(variant.name);
    $("[data-testid='dimensionsInput']").val(variant.dimensions);
    $("[data-testid='priceInput']").val(variant.price);
    $("[data-testid='stockInput']").val(variant.stock);
    $("[data-testid='barcodeInput']").val(variant.barcode);
    $("[data-testid='weightInput']").val(variant.weight);
    $("[data-testid='imagesInput']").val(variant.variantImages.join(","));
    $("[data-testid='activeInput']").prop("checked", variant.isActive);

    attributesTemp = [...variant.attributes];
    renderAttributes();

    editIndex = index;
    $("[data-testid='vrntaddbtn']").text("Update Variant");
  });

  // Remove Variant
  $(".variant-cards").on("click", ".remove-btn", function () {
    const index = $(this).data("index");
    variants.splice(index, 1);
    renderVariantCards();
  });
});