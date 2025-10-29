// Write a query to find all the ingredients supplied by 'Patty''s Premium Meats'

use("chrome-burger-db");
db.suppliers.aggregate([{
    $lookup:{
        from: "ingredients",
        localField: "_id",
        foreignField: "supplier_id",
        as: "supplied_ingredients"
    },
    {$match:{name: "Patty's Premium Meats"}}
}])
