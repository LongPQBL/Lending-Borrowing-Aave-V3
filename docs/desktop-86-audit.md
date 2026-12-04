# Original 86 desktop states: implementation and capture audit

This preserves the original numbering from [design-v3/inventory.md](../design-v3/inventory.md). **Ảnh app** means a matching screenshot exists in `design-v14-review/live-desktop` from a local fork; it does not itself establish visual approval or real-wallet testing. **Có nhánh logic** is a source/test observation, not confirmation of an exact visual state. **Thiếu/chưa xác minh** means the requested individual screen is absent, not implemented as a dedicated UI, or has no trustworthy evidence; investigate before claiming completion. Pending, rejection, wrong-network and data failures may use simulated providers; identify those fixtures explicitly in the resulting review.

Priority P0 = financial safety, failure or transaction status; P1 = all remaining required states. Preserve the original 86, and do not count extra images as substitutes. This is a point-in-time audit; UI is changing concurrently.

| # | Group | Original state | Status | How to reproduce | Evidence | Priority |
|---|---|---|---|---|---|---|
| 1 | Dashboard | default | Ảnh app | Chụp giao diện đang chạy trên fork; dashboard-position. | `live-desktop/dashboard-position.png` | P1 |
| 2 | Markets | default | Ảnh app | Chụp giao diện đang chạy trên fork; markets. | `live-desktop/markets.png` | P1 |
| 3 | Asset details | default | Ảnh app | Chụp giao diện đang chạy trên fork; asset-detail. | `live-desktop/asset-detail.png` | P1 |
| 4 | Liquidations | default | Ảnh app | Chụp giao diện đang chạy trên fork; liquidations. | `live-desktop/liquidations.png` | P1 |
| 5 | Activity | default | Có nhánh logic, chưa có ảnh | Tạo vị thế fork có giao dịch và đợi tải lịch sử hoàn tất. | Ảnh activity.png hiện là loading, không phải trạng thái default. | P1 |
| 6 | Dashboard · disconnected | empty | Ảnh app | Chụp giao diện đang chạy trên fork; dashboard-disconnected. | `live-desktop/dashboard-disconnected.png` | P1 |
| 7 | Dashboard · disconnected | warning | Có nhánh logic, chưa có ảnh | Fork: tạo nợ rồi điều chỉnh giá oracle đến vùng cảnh báo; khôi phục giá. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 8 | Dashboard · disconnected | liquidatable | Có nhánh logic, chưa có ảnh | Fork: điều chỉnh giá oracle để health factor < 1; khôi phục giá. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P0 |
| 9 | Dashboard · disconnected | no-debt | Có nhánh logic, chưa có ảnh | Fork: kết nối ví có supply nhưng không có nợ. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 10 | Dashboard · disconnected | table-loading | Có nhánh logic, chưa có ảnh | Giữ RPC trả chậm khi mở dashboard. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 11 | Dashboard · disconnected | table-error | Thiếu/chưa xác minh | Từ chối RPC dashboard và kiểm tra thông báo/lối thử lại. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P1 |
| 12 | Markets · no results | empty | Có nhánh logic, chưa có ảnh | Markets: tìm ký hiệu không tồn tại. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 13 | Markets · no results | loading | Thiếu/chưa xác minh | Giữ RPC trả chậm khi mở Markets. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P1 |
| 14 | Markets · no results | error | Thiếu/chưa xác minh | Từ chối RPC khi mở Markets. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P1 |
| 15 | Network selector | default | Có nhánh logic, chưa có ảnh | Mở nút Base Sepolia ở navigation. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 16 | Terminology tooltip | default | Có nhánh logic, chưa có ảnh | Hover/focus nút info Health factor. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 17 | Terminology tooltip | apy | Thiếu/chưa xác minh | Hover/focus tooltip APY. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P1 |
| 18 | Terminology tooltip | ltv | Thiếu/chưa xác minh | Hover/focus tooltip Max LTV. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P1 |
| 19 | Terminology tooltip | threshold | Thiếu/chưa xác minh | Hover/focus tooltip liquidation threshold. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P1 |
| 20 | Terminology tooltip | penalty | Thiếu/chưa xác minh | Hover/focus tooltip liquidation penalty. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P1 |
| 21 | Terminology tooltip | collateral | Có nhánh logic, chưa có ảnh | Hover/focus tooltip collateralization. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 22 | Connect wallet | default | Ảnh app | Mở Connect wallet với ví extension mô phỏng. | `live-desktop/wallet-options.png` | P1 |
| 23 | Connect wallet | pending | Có nhánh logic, chưa có ảnh | Giữ yêu cầu kết nối ví chưa trả kết quả. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 24 | Connect wallet | error | Ảnh app | Provider mô phỏng trả lỗi khi yêu cầu kết nối. | `live-desktop/wallet-error.png` | P0 |
| 25 | Connect wallet | no-provider | Có nhánh logic, chưa có ảnh | Mở Connect wallet không inject provider. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 26 | Connect wallet | wrong-network | Có nhánh logic, chưa có ảnh | Kết nối provider báo chain khác Base Sepolia. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P0 |
| 27 | Connected wallet | default | Có nhánh logic, chưa có ảnh | Kết nối rồi mở nút địa chỉ ví. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 28 | Unresolved transaction recovery | default | Có nhánh logic, chưa có ảnh | Khôi phục intent chưa rõ kết quả trong localStorage. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P0 |
| 29 | Faucet | default | Ảnh app | Chụp giao diện đang chạy trên fork; faucet. | `live-desktop/faucet.png` | P1 |
| 30 | Faucet | pending | Có nhánh logic, chưa có ảnh | Giữ giao dịch faucet đang chờ ví/receipt. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 31 | Faucet | success | Có nhánh logic, chưa có ảnh | Hoàn tất request faucet trên fork. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 32 | Faucet | error | Có nhánh logic, chưa có ảnh | Cho provider từ chối hoặc RPC trả lỗi faucet. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P0 |
| 33 | Supply | empty | Ảnh app | Chụp giao diện đang chạy trên fork; supply. | `live-desktop/supply.png` | P1 |
| 34 | Supply | default | Ảnh app | Chụp giao diện đang chạy trên fork; supply-amount. | `live-desktop/supply-amount.png` | P1 |
| 35 | Supply | review | Ảnh app | Chụp giao diện đang chạy trên fork; supply-review. | `live-desktop/supply-review.png` | P1 |
| 36 | Supply | approval | Có nhánh logic, chưa có ảnh | Supply: Chọn nguồn cần approve; review allowance. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 37 | Supply | approval-pending | Thiếu/chưa xác minh | Supply: Giữ yêu cầu approve tại ví, chưa trả hash. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P1 |
| 38 | Supply | final-review | Ảnh app | Chụp giao diện đang chạy trên fork; supply-approval. | `live-desktop/supply-approval.png` | P1 |
| 39 | Supply | pending | Thiếu/chưa xác minh | Supply: Giữ receipt sau khi có hash; kiểm tra trạng thái pending. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P0 |
| 40 | Supply | success | Ảnh app | Chụp giao diện đang chạy trên fork; supply-confirmed. | `live-desktop/supply-confirmed.png` | P1 |
| 41 | Supply | error | Có nhánh logic, chưa có ảnh | Supply: Mô phỏng RPC lỗi hoặc giao dịch revert. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P0 |
| 42 | Supply | rejected | Có nhánh logic, chưa có ảnh | Supply: Provider trả code 4001 khi xác nhận. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P0 |
| 43 | Withdraw | empty | Ảnh app | Chụp giao diện đang chạy trên fork; withdraw. | `live-desktop/withdraw.png` | P1 |
| 44 | Withdraw | default | Ảnh app | Chụp giao diện đang chạy trên fork; withdraw-amount. | `live-desktop/withdraw-amount.png` | P1 |
| 45 | Withdraw | review | Có nhánh logic, chưa có ảnh | Withdraw: Nhập amount hợp lệ, bấm Review. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 46 | Withdraw | pending | Thiếu/chưa xác minh | Withdraw: Giữ receipt sau khi có hash; kiểm tra trạng thái pending. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P0 |
| 47 | Withdraw | success | Có nhánh logic, chưa có ảnh | Withdraw: Hoàn tất giao dịch trên fork và chụp xác nhận. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 48 | Withdraw | error | Có nhánh logic, chưa có ảnh | Withdraw: Mô phỏng RPC lỗi hoặc giao dịch revert. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P0 |
| 49 | Withdraw | rejected | Có nhánh logic, chưa có ảnh | Withdraw: Provider trả code 4001 khi xác nhận. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P0 |
| 50 | Borrow | empty | Ảnh app | Chụp giao diện đang chạy trên fork; borrow. | `live-desktop/borrow.png` | P1 |
| 51 | Borrow | default | Ảnh app | Chụp giao diện đang chạy trên fork; borrow-amount. | `live-desktop/borrow-amount.png` | P1 |
| 52 | Borrow | review | Có nhánh logic, chưa có ảnh | Borrow: Nhập amount hợp lệ, bấm Review. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 53 | Borrow | pending | Thiếu/chưa xác minh | Borrow: Giữ receipt sau khi có hash; kiểm tra trạng thái pending. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P0 |
| 54 | Borrow | success | Có nhánh logic, chưa có ảnh | Borrow: Hoàn tất giao dịch trên fork và chụp xác nhận. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 55 | Borrow | error | Có nhánh logic, chưa có ảnh | Borrow: Mô phỏng RPC lỗi hoặc giao dịch revert. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P0 |
| 56 | Borrow | rejected | Có nhánh logic, chưa có ảnh | Borrow: Provider trả code 4001 khi xác nhận. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P0 |
| 57 | Repay | empty | Ảnh app | Chụp giao diện đang chạy trên fork; repay. | `live-desktop/repay.png` | P1 |
| 58 | Repay | default | Ảnh app | Chụp giao diện đang chạy trên fork; repay-amount. | `live-desktop/repay-amount.png` | P1 |
| 59 | Repay | source | Thiếu/chưa xác minh | Repay: mở lựa chọn nguồn trả từ token control. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P1 |
| 60 | Repay | review | Có nhánh logic, chưa có ảnh | Repay: Nhập amount hợp lệ, bấm Review. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 61 | Repay | approval | Có nhánh logic, chưa có ảnh | Repay: Chọn nguồn cần approve; review allowance. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 62 | Repay | approval-pending | Thiếu/chưa xác minh | Repay: Giữ yêu cầu approve tại ví, chưa trả hash. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P1 |
| 63 | Repay | final-review | Có nhánh logic, chưa có ảnh | Repay: Sau approve thành công, xem phí/giao dịch tiếp theo. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 64 | Repay | pending | Thiếu/chưa xác minh | Repay: Giữ receipt sau khi có hash; kiểm tra trạng thái pending. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P0 |
| 65 | Repay | success | Có nhánh logic, chưa có ảnh | Repay: Hoàn tất giao dịch trên fork và chụp xác nhận. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 66 | Repay | error | Có nhánh logic, chưa có ảnh | Repay: Mô phỏng RPC lỗi hoặc giao dịch revert. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P0 |
| 67 | Repay | rejected | Có nhánh logic, chưa có ảnh | Repay: Provider trả code 4001 khi xác nhận. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P0 |
| 68 | Collateral | default | Ảnh app | Chụp giao diện đang chạy trên fork; collateral. | `live-desktop/collateral.png` | P1 |
| 69 | Collateral | enable | Có nhánh logic, chưa có ảnh | Collateral: Dùng vị thế collateral đang tắt; chọn bật. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 70 | Collateral | pending | Thiếu/chưa xác minh | Collateral: Giữ receipt sau khi có hash; kiểm tra trạng thái pending. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P0 |
| 71 | Collateral | success | Có nhánh logic, chưa có ảnh | Collateral: Hoàn tất giao dịch trên fork và chụp xác nhận. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 72 | Collateral | error | Có nhánh logic, chưa có ảnh | Collateral: Mô phỏng RPC lỗi hoặc giao dịch revert. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P0 |
| 73 | E-Mode | default | Ảnh app | Chụp giao diện đang chạy trên fork; emode. | `live-desktop/emode.png` | P1 |
| 74 | E-Mode | incompatible | Có nhánh logic, chưa có ảnh | Dùng cấu hình fork hoặc mock nợ không thuộc category. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 75 | E-Mode | pending | Thiếu/chưa xác minh | E-Mode: Giữ receipt sau khi có hash; kiểm tra trạng thái pending. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P0 |
| 76 | E-Mode | success | Có nhánh logic, chưa có ảnh | E-Mode: Hoàn tất giao dịch trên fork và chụp xác nhận. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 77 | E-Mode | error | Có nhánh logic, chưa có ảnh | E-Mode: Mô phỏng RPC lỗi hoặc giao dịch revert. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P0 |
| 78 | Liquidation | default | Có nhánh logic, chưa có ảnh | Liquidation: Mở modal với vị thế fork phù hợp và nhập amount. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 79 | Liquidation | review | Có nhánh logic, chưa có ảnh | Liquidation: Nhập amount hợp lệ, bấm Review. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
| 80 | Liquidation | approval | Thiếu/chưa xác minh | Liquidation: Chọn nguồn cần approve; review allowance. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P1 |
| 81 | Liquidation | final-review | Thiếu/chưa xác minh | Liquidation: Sau approve thành công, xem phí/giao dịch tiếp theo. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P1 |
| 82 | Liquidation | changed | Thiếu/chưa xác minh | Sau review, thay đổi vị thế hoặc giá và thử confirm. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P0 |
| 83 | Liquidation | pending | Thiếu/chưa xác minh | Liquidation: Giữ receipt sau khi có hash; kiểm tra trạng thái pending. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P0 |
| 84 | Liquidation | success | Thiếu/chưa xác minh | Liquidation: Hoàn tất giao dịch trên fork và chụp xác nhận. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P0 |
| 85 | Liquidation | error | Thiếu/chưa xác minh | Liquidation: Mô phỏng RPC lỗi hoặc giao dịch revert. | Chỉ có ảnh concept cũ; cần kiểm tra trạng thái app. | P0 |
| 86 | Add to wallet | default | Có nhánh logic, chưa có ảnh | Trang tài sản: mở Add to wallet. | Đối chiếu mã/test; chưa chứng minh có UI riêng đúng bản mẫu. | P1 |
