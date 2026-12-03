# Kế hoạch triển khai Aave V3 demo

**Mục tiêu:** Demo lending/borrowing Aave V3 trên Base Sepolia theo `spec.md`, có dữ liệu và giao dịch on-chain thực, kèm kiểm thử và review độc lập.

1. Xác định cấu hình và script triển khai Aave V3. Sao chép mã nguồn sạch vào workspace riêng, không ghi đè thay đổi hiện có. Mô phỏng triển khai trước khi broadcast; ước lượng cả phí L2 và L1; kiểm tra chain ID, số dư, quyền admin. Cấu hình token thử nghiệm, giá oracle, reserve, E-Mode và faucet. Lưu deployment report và ABI, không lưu khóa.
2. Tạo UI theo Taste Skill, đầu tiên xuất ảnh desktop/mobile để duyệt. Tách trạng thái minh họa khỏi on-chain; accessibility, thiết bị và thuật ngữ như spec.
3. Kết nối ví, đọc thị trường và vị thế, xử lý token số học chính xác và preview. Hỗ trợ network selector và explorer đúng chain.
4. Thực hiện faucet, approve, supply, withdraw, borrow, repay, collateral và E-Mode; theo dõi receipt và Activity. Trạng thái không thành công nếu chưa có receipt xác nhận.
5. Thiết lập nguồn khám phá borrower (index events) và xác thực trạng thái trực tiếp từ chain; tích hợp chọn nợ, collateral, thanh lý, stale-state, và receipt.
6. Kiểm thử từng hợp đồng và luồng; chạy kịch bản UI có ví test và dữ liệu testnet: ví mới, supply, collateral, borrow, trả một phần/toàn bộ, withdraw, E-Mode hợp lệ/bị khóa, sai mạng, faucet, thanh lý, từ chối ví và lỗi. Ghi rõ kịch bản nào chạy thật hay giả lập.
7. Agent độc lập review mã, rủi ro giao dịch, test và đối chiếu yêu cầu; khắc phục phát hiện quan trọng và chạy lại kiểm thử liên quan. Ghi địa chỉ, tx, chi phí, kết quả và giới hạn trong tài liệu bàn giao.

## Các điểm từ review độc lập cần giải quyết

- DefaultMarketInput không tạo reserve, token, oracle, E-Mode, thanh khoản hay faucet: cần script cấu hình riêng, lưu thông số, quyền admin, địa chỉ và receipt.
- Mô phỏng đầy đủ và tính cả phí dữ liệu L1 trước broadcast; dự trù ETH cho borrower và liquidator, tránh triển khai dở khi thiếu phí.
- Dùng oracle test có kiểm soát giá để tạo vị thế thanh lý; có actor và dữ liệu cố định để tái lập. Nguồn danh sách borrower phải xử lý restart/reorg hoặc giới hạn danh sách actor demo, và kiểm tra lại on-chain.
- Repay bằng aToken phải tính giới hạn collateral và health factor; thanh lý hiển thị bonus, phí giao thức và số thực nhận.
- Chuyển E-Mode trong Supply có thể là giao dịch riêng; nếu supply thất bại phải thể hiện E-Mode đã đổi. Đổi tài khoản hoặc chain phải hủy preview cũ.
- Kế hoạch hiện tại là phạm vi cấp cao, cần bổ sung đường dẫn, interface, câu lệnh và tiêu chí kiểm thử cụ thể trước khi thực thi từng phần.
