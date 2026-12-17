// bill.js - მეგობრებს შორის თანხის გაყოფა
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
// work out each share here
const eachShare = (bill - leftover) / friends;

// ლუწ-კენტის და თანხის შემოწმება მხოლოდ === გამოყენებით
const isEvenFriends = friends % 2 === 0;
const isExactSplit = leftover === 0;

// ორი პირობის გაერთიანება && ოპერატორით
const canPay = wallet >= eachShare && bill > 0;

// შედეგების დაბეჭდვა
console.log(`Total bill: ${bill}`);
console.log(`Friends: ${friends}`);
console.log(`Each friend pays (whole number): ${eachShare}`);
console.log(`Leftover amount: ${leftover}`);
console.log(`Is friends count even? ${isEvenFriends}`);
console.log(`Is split exact (no leftover)? ${isExactSplit}`);
console.log(`Can pay from wallet and bill is positive? ${canPay}`);

// არასწორი რიცხვის კონვერტაციის შემოწმება
console.log(Number("ten")); // 




