# Bước 1: vào nodejs.org, tải bản mới nhất v27 để có nhiều tính năng nhất
# Bước 2 (Windows): mở PowerShell bằng quyền Administrator rồi chạy
Set-ExecutionPolicy Unrestricted
# Bước 3 (macOS): cài package dotenv
sudo npm install -g dotenv
# Bước 4: nếu npm báo lỗi thì xoá file khoá rồi cài lại
del package-lock.json
npm install
# Bước 5: lưu code lên Git
git add node_modules package.json bai-01-cai-dat .env


# Bước 1: vào nodejs.org, Chọn bản LTS
# Bước 2 (Windows): PowerShell chặn npm: dùng Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser hoặc gõ npm.cmd. Không dùng Unrestricted
# Bước 3 (macOS): cài package dotenv
sudo npm install dotenv
# Bước 4: nếu npm báo lỗi thì hỏi lại nguyên nhân thật. Thường chỉ cần xoá node_modules rồi npm install
# Bước 5: lưu code lên Git
git add package.json bai-01-cai-dat