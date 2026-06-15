# Tổng quan offline first

Chức năng hỗ trợ offline mang đến cho người dùng khả năng lưu trữ các dữ liệu như trang, workspace, và thông tin cá nhân trực tiếp trên thiết bị của mình. Nhờ đó, client có thể sử dụng ứng dụng một cách mượt mà mà không cần kết nối mạng liên tục. Đồng thời, chức năng này cũng đảm bảo quá trình đồng bộ dữ liệu giữa client và server diễn ra an toàn, bảo mật.

Đối với ứng dụng "Giấy", việc tích hợp cơ chế offline-first là điều kiện tiên quyết. Cơ chế này ưu tiên sử dụng dữ liệu từ local trước khi truy xuất lên server, giúp người dùng trải nghiệm tốc độ phản hồi tức thì, không bị gián đoạn do mạng. Bên cạnh đó, dữ liệu vẫn được đồng bộ lên server khi cần thiết, đảm bảo tính liên tục và an toàn cho thông tin của người dùng.

> Lưu ý!: Cơ chế offline-first chỉ hỗ trợ ứng dụng desktop

Trước khi nói về chức năng hỗ trợ offline, ta cần hiểu về cơ chế lưu trữ dữ liệu offline và cách thức đồng bộ dữ liệu giữa client và server. Tìm hiểu nó trước trong [kiến trúc hệ thống](./architecture.md)

- Dữ liệu local ở đây ta sử dụng là một `SQLite` database, nó được lưu trong [`tauri::api::path::BaseDirectory::AppConfig`](https://docs.rs/tauri/2.0.0/tauri/path/enum.BaseDirectory.html#variant.AppConfig)

### Tiên quyết

Một số thứ cần tìm hiểu trước khi đi sâu vào nội dung này:

- [Chức năng cộng tác với Yjs](./collaborate-with-yjs.md)

### Những gì cần lưu trữ offline?

- Trang tài liệu _(đầy đủ thông tin về trang: `id`, `yDoc`, `id` trang cha,...)_
- Nội dung của trang tài liệu _(là phần yDoc)_
- Hình ảnh trong trang tài liệu
- Workspace của người dùng
- Thông tin cá nhân người dùng

> [!Warning]
> Lưu ý **nội dung trang tài liệu** `!=` **trang tài liệu**. Việc xử lý đồng bộ nội dung trang tài liệu đã được quản lý bởi Yjs. Nhưng trang tài liệu thì không, ta phải xử lý phần này thủ công

# Kiến trúc

### Dịch vụ đồng bộ trang

Thông thường, Yjs chỉ hỗ trợ đồng bộ dữ liệu cho trang tài liệu mà người dùng đang mở tại thời điểm đó. Vậy còn những trang khác, những trang khi chưa được mở thì ta phải làm sao để đồng bộ chúng?

Dịch vụ đồng bộ trang ra đời để giải quyết vấn đề này: nó đảm nhận việc đồng bộ hóa cả trang tài liệu và nội dung của tất cả các trang vào dữ liệu local của người dùng, hoạt động âm thầm phía sau để đảm bảo mọi dữ liệu luôn được cập nhật và sẵn sàng, dù người dùng có mở trang đó hay không.

### Trường hợp không có sẵn nội dung trang tài liệu trong local

Khi dữ liệu nội dung trang tài liệu chưa có sẵn trong bộ nhớ cục bộ (local), việc khởi tạo provider với document = null sẽ chuyển giao hoàn toàn trách nhiệm lấy dữ liệu cho Yjs Server.

Tại Yjs Server, nó luôn fetch dữ liệu nội dung trang từ backend mỗi khi room được tạo. Và chỉ khi Yjs Server fetch xong dữ liệu, nó mới tiến hành đồng bộ document với client.

Chỉ sau khi provider nhận được xác nhận đồng bộ và yDoc đã được điền đầy đủ dữ liệu, Client mới có thể tiến hành hiển thị UI cho người dùng.
