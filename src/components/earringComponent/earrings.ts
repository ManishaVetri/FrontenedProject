import earring1 from '../../assets/earrings/earring1.jfif';
import earring2 from '../../assets/earrings/earring2.jfif';
import earring3 from '../../assets/earrings/earring3.jfif';
import earring4 from '../../assets/earrings/earring4.jfif';
import earring5 from '../../assets/earrings/earring5.jfif';
import earring6 from '../../assets/earrings/earring6.jfif';
import earring7 from '../../assets/earrings/earring7.jfif';
import earring8 from '../../assets/earrings/earring8.jfif';
import earring10 from '../../assets/earrings/earring10.jfif';
import earring11 from '../../assets/earrings/earring11.jfif';
import earring12 from '../../assets/earrings/earring12.jfif';
import earring13 from '../../assets/earrings/earring13.jfif';
import earring14 from '../../assets/earrings/earring14.jfif';
import earring15 from '../../assets/earrings/earring15.jfif';
import earring16 from '../../assets/earrings/earring16.jfif';
import earring17 from '../../assets/earrings/earring17.jfif';
import earring18 from '../../assets/earrings/earring18.jfif';
import earring19 from '../../assets/earrings/earring19.webp';

export interface Earring {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const earringsData: Earring[] = [
  { id: 1, name: "Blue Jhumka Earring", price: 250, image: earring1 },
  { id: 2, name: "Bow Pearl", price: 150, image: earring2 },
  { id: 3, name: "Peacock", price: 300, image: earring3 },
  { id: 4, name: "White Pearl", price: 180, image: earring4 },
  { id: 5, name: "Pearl", price: 120, image: earring5 },
  { id: 6, name: "White Jhumka", price: 380, image: earring6 },
  { id: 7, name: "Rosy", price: 220, image: earring7 },
  { id: 8, name: "GreenStone Jhumka", price: 150, image: earring13 },
  { id: 9, name: "White Stud", price: 110, image: earring15 },
  { id: 10, name: "White Light", price: 370, image: earring16 },
  { id: 11, name: "Bow Ring", price: 150, image: earring11 },
  { id: 12, name: "White Heart", price: 170, image: earring12 },
  { id: 13, name: "Lotus", price: 350, image: earring19 },
  { id: 14, name: "Trendy Bow", price: 200, image: earring8 },
  { id: 15, name: "Bharatanatyam", price: 450, image: earring14 },
  { id: 16, name: "Pink and White", price: 120, image: earring10 },
  { id: 17, name: "MultiColor", price: 175, image: earring18 },
  { id: 18, name: "White Stone", price: 220, image: earring17 },
];