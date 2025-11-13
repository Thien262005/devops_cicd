console.log('Bắt đầu chạy test...');

// Giả lập một bài test
const expected = 10;
const actual = 5 + 5;

if (actual === expected) {
    console.log('Test thành công! (5 + 5 = 10)');
    process.exit(0); // thành công
} else {
    console.error(`Test thất bại! Mong đợi ${expected} nhưng nhận được ${actual}`);
    process.exit(1); // lỗi
}