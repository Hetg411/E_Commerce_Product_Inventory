let express=require("express");
let app=express();
let mongoose=require("mongoose");
let mod=require("./models/Product")
let multer=require("multer");
const path = require("path");


const upload = multer({ dest: 'uploads/' });
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

mongoose.connect('mongodb://127.0.0.1:27017/Product')
  .then(() => console.log('Connected!'));

let port=8080;

app.set('views', path.join(__dirname, 'views'));

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get("/inventory/edit/:id", async (req, res) => {
  const { id } = req.params;
  const product = await mod.findById(id);
  res.render("editproduct.ejs", { product });
});

app.post("/inventory/edit/:id", upload.single("image"), async (req, res) => {
  const { id } = req.params;

  // Prepare the updated data
  const updatedData = {
    name: req.body.name,
    description: req.body.description,
    catagory: req.body.catagory,
    Brand: req.body.Brand,
    price: req.body.price,
    disscount: req.body.disscount,
    rating: req.body.rating,
  };

  // If new image uploaded → update the image object
  if (req.file) {
    updatedData.image = {
      filename: req.file.filename,
      url: `/uploads/${req.file.filename}`
    };
  }

  await mod.findByIdAndUpdate(id, updatedData);
  res.redirect("/inventory");
});

app.get("/inventory/delete/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await mod.findByIdAndDelete(id);
    res.redirect("/inventory");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error deleting product");
  }
}); 



app.get("/products/:id/rate", async (req, res) => {
  const { id } = req.params;
  const product = await mod.findById(id);
  res.render("rateProduct.ejs", { product });
});

app.post("/products/:id/rate", async (req, res) => {
  const { id } = req.params;
  const { rating } = req.body;

  await mod.findByIdAndUpdate(id, { rating });
  const product = await mod.findById(id);
    if (!product) return res.status(404).send("Product not found");
 res.render("productdetails.ejs", { product });
});


app.get("/product/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const product = await mod.findById(id);
    if (!product) return res.status(404).send("Product not found");
    res.render("productdetails.ejs", { product });
  } catch (err) {
    console.log(err);
    res.status(500).send("Error loading product details");
  }
});


app.post("/inventory/add", upload.single("image"), async (req, res) => {
  try {
    const { name, description, catagory, Brand, price, disscount, rating } = req.body;

    const newProduct = new mod({
      name,
      description,
      catagory,
      Brand,
      price,
      disscount,
      rating,
      image: {
        filename: req.file.filename,
        url: `/uploads/${req.file.filename}`
      }
    });

    await newProduct.save();
    res.redirect("/inventory"); // redirect back to inventory page
  } catch (err) {
    console.error(err);
    res.send("Error saving product");
  }
});

app.get("/inventory/add", (req, res) => {
  res.render("addProduct");
});

app.get("/inventory", async (req, res) => {
  try {
    const products = await mod.find();
    res.render("inventory", { products });
  } catch (err) {
    console.error(err);
    res.send("Error loading inventory");
  }
});

app.get("/",async(req,res)=>{

    let products=await mod.find();
    res.render("home.ejs",{products});
})
app.listen(port,()=>{
    console.log("Listning at 8080");
})