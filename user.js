const userData = {value1: "val 1",value2: "val2"};

const fetchUser = (req,res) =>{
    return res.status(200).send(userData);
};

module.exports = {fetchUser};