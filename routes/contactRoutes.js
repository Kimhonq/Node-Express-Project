const express = require("express");
const router = express.Router();
const {    
    getContacts,
    createContact,
    getContact, 
    updateContact,
    deleteContact,
} = require("../controllers/contactController")

// router.route("/").get((req, res) => {
//     res.status(200).json({ message: "Get all contacts"});
// });
// router.route("/").get(getContact);

// router.route("/").post((req, res) => {
//     res.status(200).json({ message: "Create contacts"});
// });
// router.route("/").post(createContact);

// router.route("/:id").get((req, res) => {
//     res.status(200).json({ message: `Get contacts for ${req.params.id}`});
// });

// router.route("/:id").get(getContact);

// router.route("/:id").put((req, res) => {
//     res.status(200).json({ message: `Update contacts for ${req.params.id}`});
// });

// router.route("/:id").put(updateContact);

// router.route("/:id").delete((req, res) => {
//     res.status(200).json({ message: `Deleting contacts for ${req.params.id}`});
// });

// router.route("/:id").delete(deleteContact);


router.route("/").get(getContact).post(createContact);
router.route("/:id").get(getContact).put(updateContact).delete(deleteContact);



module.exports = router; 