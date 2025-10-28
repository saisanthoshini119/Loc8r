const homelist=(req,res)=>{
    res.render('index',{title:'sai santhoshini 23eg107e56'});
}
const locationInfo=(req,res)=>{
    res.render('index',{title:'Location Info'});
}
const addReview=(req,res)=>{
    res.render('index',{title:'Add Review'});
};
module.exports={
    homelist,
    locationInfo,
    addReview
};