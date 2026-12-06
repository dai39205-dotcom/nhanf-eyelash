# NHANF eyelash – Hướng dẫn đưa web lên và dùng trang admin

## A. Đưa web lên (làm 1 lần)
1. Vào GitHub, tạo repository mới (ví dụ `nhanf-eyelash`). Tải TOÀN BỘ nội dung thư mục này lên (index.html, admin, api, content, css, js, images).
2. Vào Vercel > Add New > Project > chọn repo vừa tạo > Deploy. Ghi lại địa chỉ web, ví dụ `https://nhanf-eyelash.vercel.app`.
3. Vào GitHub > Settings > Developer settings > OAuth Apps > New OAuth App:
   - Homepage URL: địa chỉ web Vercel ở bước 2
   - Authorization callback URL: địa chỉ web + `/api/callback`  (ví dụ `https://nhanf-eyelash.vercel.app/api/callback`)
   Bấm Register, rồi Generate a new client secret. Giữ lại Client ID và Client secret.
4. Vào Vercel > project > Settings > Environment Variables, thêm 2 biến:
   - `GITHUB_CLIENT_ID` = Client ID
   - `GITHUB_CLIENT_SECRET` = Client secret
5. Mở file `admin/config.yml` trên GitHub, sửa 3 dòng: `repo` (tên-github/tên-repo), `branch` (thường là main), `base_url` (địa chỉ web Vercel). Bấm Commit.
6. Vào Vercel > Deployments > Redeploy để áp dụng các biến vừa thêm.

## B. Thêm ảnh hằng ngày
1. Mở `địa-chỉ-web/admin`, bấm Login with GitHub (dùng tài khoản có quyền ghi vào repo).
2. Chọn "Nội dung website" để:
   - Thay ảnh banner, ảnh giới thiệu
   - Thêm ảnh vào "Thư viện mẫu mi": bấm Add, chọn ảnh, chọn kiểu mi, chọn ảnh dọc hoặc vuông
   - Sửa tên, mô tả, giá dịch vụ (để trống giá sẽ hiện "Liên hệ tư vấn")
   - Nhập đánh giá khách hàng thật (không nhập thì mục này tự ẩn)
3. Bấm Publish. Khoảng 1 phút sau web tự cập nhật.

Mẹo ảnh: dùng .jpg hoặc .webp, cạnh dài khoảng 1600px, dưới 300KB để web tải nhanh. Thư viện sẽ hiện ảnh minh họa cho đến khi bạn thêm ảnh thật đầu tiên.
