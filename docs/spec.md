# Aave V3 lending demo — thiết kế và yêu cầu

## Mục tiêu
Ứng dụng demo trên Base Sepolia (chain ID 84532) cho supply, withdraw, borrow, repay, quản lý collateral và E-Mode, thanh lý và faucet. Dùng market Aave V3 riêng từ `aave-v3-origin` khi triển khai khả thi; không nhầm với deployment chính thức. Hợp đồng và dữ liệu demo được ghi rõ. Các thông số, giới hạn, category và trạng thái giao dịch phải đọc từ chain, không dùng giá trị minh họa như giá thật.

## Thiết kế cho Taste Skill
Taste Skill chịu trách nhiệm thiết kế trực quan: màu, typography, hierarchy, layout, responsive và trạng thái. Dựng giao diện chạy được và chụp ảnh desktop/mobile để duyệt. Đây là ứng dụng tài chính tương tác, không ép cấu trúc landing page lên dashboard. Các yêu cầu dưới đây mô tả hành vi, không áp đặt giao diện cuối cùng. Icon token và network có fallback rõ ràng; thuật ngữ có thông tin mở được bằng hover, focus và chạm. Dữ liệu tiền dùng số học chính xác; dữ liệu chưa có hiển thị rõ, không giả lập giao dịch thành công.

## Điều hướng và ví
Nav Dashboard, Markets, Liquidations, Activity, Faucet chỉ cho testnet, dropdown network theo nhóm Mainnet/Testnet chứa icon và tên mạng, nút connect. Lựa chọn trong demo chỉ gồm network được cấu hình. Modal connect nêu nhà cung cấp có sẵn, chờ ví, từ chối và lỗi. Sau kết nối hiện địa chỉ rút gọn; menu sao chép, explorer và disconnect. Sai mạng có Switch network và không gửi giao dịch sai chain.

## Dashboard
Tổng quan net worth, total supplied, total borrowed, health factor, E-Mode. Thanh LTV cùng đơn vị đánh dấu current LTV, max LTV và liquidation threshold, cùng số sức vay còn lại; Health Factor riêng. Khi chưa có nợ hiện —. Cảnh báo rủi ro nêu số và hành động supply/repay; ngưỡng cảnh báo không phải ngưỡng giao thức.
Bốn bảng: Your supplies (asset, balance, supply APY, collateral toggle, supply/withdraw/details); Your borrows (asset, debt, borrow APY, repay/borrow/details); Assets to supply (asset, ví, APY, khả năng collateral, supply/details); Assets to borrow (asset, mức vay khả dụng, APY, thanh khoản, borrow/details). Token có icon/tên/mã. Các cột phù hợp có sort tăng giảm theo giá trị, dữ liệu trống cuối; mobile có Sort by.

## Giao dịch
Modal giữa màn hình desktop; mobile phù hợp màn hình nhỏ. Mọi modal hiện nhập số, USD ước tính, số dư, Max thực sự hợp lệ, phí mạng, lỗi và trạng thái. Không dùng floating point để tính token. Giao dịch: approve khi cần → xác nhận ví → pending → success/failure trong modal; đóng khi pending vẫn theo dõi Activity. Không giả thành công khi chưa có receipt. Network, token và dữ liệu thay đổi phải invalidate preview.
- Supply: collateral options Default và các E-Mode category khả dụng theo cấu hình, hiển thị token vay, LTV, penalty, active và lý do bị khóa. Collateralization là trạng thái dự kiến, không có toggle trong modal. Chuyển E-Mode là hành động tài khoản và các bước giao dịch phải rõ ràng.
- Withdraw: số có thể rút theo sức vay và thanh khoản, số dư và health factor trước/sau, cảnh báo rủi ro.
- Borrow: sức vay khả dụng, APY, nợ, borrowing power và health factor trước/sau; lý do bị chặn, E-Mode tương thích.
- Repay: chọn nguồn qua nút token ở ô amount: token trong ví hoặc aToken tương ứng khi hỗ trợ. Cập nhật nguồn, supply còn lại, nợ và health factor; xử lý trả toàn bộ và lãi phát sinh.
- Collateral: toggle ở Your supplies áp dụng toàn bộ số dư của reserve, xác nhận và dự báo tác động trước/sau; giữ trạng thái cũ cho đến receipt.
- E-Mode: Manage, category và tài sản collateral/borrow, LTV, threshold, penalty, active, lý do không tương thích; review tác động toàn tài khoản trước khi ký.

## Markets và asset details
Markets tìm kiếm, lọc, sort tài sản theo total supply/borrow, APY, thanh khoản, trạng thái, supply/borrow/details. Asset details có icon token, icon explorer contract cạnh tên, icon/tên network; Add to wallet dropdown cho underlying và aToken với địa chỉ tương ứng. Tổng supply/borrow, APY, caps, thanh khoản; collateral options và risk parameters; vị thế ví và các hành động; lịch sử chỉ khi nguồn hỗ trợ.

## Faucet, liquidations, activity
Faucet là nút nav mở modal danh sách token thử nghiệm, số dư, lượng nhận, trạng thái/cooldown, nút nhận; hỗ trợ native token chỉ nếu có nguồn cấp. Liquidations: danh sách vị thế đủ điều kiện, filter/sort/refresh; chi tiết debt và collateral; modal chọn debt, collateral, amount, max, bonus, phí, lựa chọn aToken/underlying khi hỗ trợ, approve và ký; kiểm tra lại trước giao dịch. Nguồn indexer cần thiết để khám phá tài khoản, không giả định Pool có API liệt kê tất cả người vay. Activity hiển thị giao dịch của ví, filter/sort, chi tiết/explorer; pending hoặc bị từ chối trước khi gửi phân biệt với sự kiện on-chain và lưu cục bộ.

## Kiểm tra và bàn giao
Kiểm thử trên Base Sepolia: cấu hình thị trường, ví và sai mạng; faucet, supply, collateral, borrow, repay, withdraw, E-Mode, thanh lý; số liệu preview, lỗi/receipt và bảo toàn trạng thái. Ghi địa chỉ, block, ABI, cách chạy và hạn chế. Không đưa khóa ví vào repo. Ảnh nháp phải phản ánh trạng thái thật hoặc đánh dấu mock.
