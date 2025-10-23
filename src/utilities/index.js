import toast from "react-hot-toast";

export const getItems = () => {
  return JSON.parse(localStorage.getItem('cart')) || [];
};

export const addToCart = (x) => {
  const added = getItems();
  const isExist = added.find(item => item.product_id == x.product_id);
  
  if (isExist) return toast.error('The item is already added!');
  
  added.push(x);
  localStorage.setItem('cart', JSON.stringify(added));
  toast.success('Successfully Added To Cart!');
};

export const getBookMark = () => {
    return JSON.parse(localStorage.getItem('bookMark')) || [];
}

export const addToBookMark = x => {
    const bookMark = getBookMark();
    const isExist = bookMark.find(item => item.product_id == x.product_id);
    if (isExist) return toast.error('The item is already is BookMark!');
    bookMark.push(x);
    localStorage.setItem('bookMark', JSON.stringify(bookMark));
    toast.success('Successfully Added To BookMark')
}

export const bookMarkRemove = id => {
  const bookMark1 = getBookMark();
  const filterRemove = bookMark1.filter(item => item.product_id != id)
  localStorage.setItem('bookMark', JSON.stringify(filterRemove));
  toast.success('Remove Successfully')

}

