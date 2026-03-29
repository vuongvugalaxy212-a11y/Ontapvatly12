// --- 1. KHO KIẾN THỨC TỔNG HỢP CHI TIẾT (CHƯƠNG 1 & 2) ---
var physicsData = {
    theory1: '<div class="max-w-4xl mx-auto space-y-8 pb-20">' +
        '<h2 class="text-3xl font-black text-orange-600 uppercase border-b-4 border-orange-200 pb-2 italic">🔥 CHƯƠNG 1: VẬT LÍ NHIỆT</h2>' +
        
        // 1. Cấu tạo chất
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic">1. Cấu tạo chất</h3>' +
            '<ul class="list-disc pl-6 text-sm text-slate-700 space-y-1">' +
                '<li>Chất được cấu tạo từ các hạt riêng biệt gọi là nguyên tử, phân tử.</li>' +
                '<li>Các phân tử chuyển động hỗn loạn không ngừng.</li>' +
                '<li>Giữa các phân tử có lực tương tác (Lực hút & Lực đẩy).</li>' +
            '</ul>' +
            '<div class="bg-orange-50 p-4 rounded-2xl border border-orange-100 text-xs italic">' +
                '🔎 <b>Giải thích:</b> "Hỗn loạn" = không theo quy luật cố định. Lực hút giữ các phân tử không tách rời, lực đẩy ngăn chúng chồng lên nhau.' +
            '</div>' +
        '</section>' +

        // 2. Nội năng
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic">2. Nội năng</h3>' +
            '<p class="text-sm font-medium">Nội năng (U) = Tổng Động năng nhiệt + Thế năng tương tác.</p>' +
            '<div class="grid grid-cols-2 gap-3 text-[11px]">' +
                '<div class="p-3 bg-white border rounded-xl"><b>Động năng:</b> do chuyển động nhanh/chậm.</div>' +
                '<div class="p-3 bg-white border rounded-xl"><b>Thế năng:</b> do khoảng cách giữa các phân tử.</div>' +
            '</div>' +
            '<p class="text-sm font-bold text-orange-600">👉 Tăng nhiệt độ → tăng Động năng | Chuyển thể → thay đổi Thế năng.</p>' +
        '</section>' +

        // 3. Cách thay đổi nội năng
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic">3. Cách làm thay đổi nội năng</h3>' +
            '<div class="space-y-3 text-sm">' +
                '<p><b>a. Thực hiện công:</b> Nén khí (U tăng), Khí nở (U giảm).</p>' +
                '<p><b>b. Truyền nhiệt:</b> Dẫn nhiệt, Đối lưu, Bức xạ (truyền năng lượng không cần làm công).</p>' +
            '</div>' +
        '</section>' +

        // 4. Nguyên lí I
        '<section class="space-y-4 bg-slate-900 text-white p-6 rounded-3xl shadow-xl">' +
            '<h3 class="font-bold text-blue-400 italic">4. NGUYÊN LÍ I NHIỆT ĐỘNG LỰC HỌC</h3>' +
            '<div class="text-center text-3xl font-mono font-black my-4">ΔU = A + Q</div>' +
            '<div class="grid grid-cols-2 gap-2 text-[10px] uppercase font-bold text-center">' +
                '<div class="text-orange-400">Q > 0: Nhận nhiệt | Q < 0: Tỏa nhiệt</div>' +
                '<div class="text-blue-400">A > 0: Nhận công | A < 0: Sinh công</div>' +
            '</div>' +
            '<p class="text-[10px] italic mt-4 text-slate-400 text-center">🔎 Nhận vào → Dương (+), Cho ra → Âm (-)</p>' +
        '</section>' +

        // 5. Nhiệt lượng & 6. Chuyển thể
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic">5 & 6. Nhiệt lượng & Chuyển thể</h3>' +
            '<div class="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-center">' +
                '<div class="p-4 bg-white border rounded-2xl shadow-sm"><p class="text-[10px] mb-1">Biến thiên t°</p><p class="font-black">Q = mcΔt</p></div>' +
                '<div class="p-4 bg-white border rounded-2xl shadow-sm"><p class="text-[10px] mb-1">Nóng chảy</p><p class="font-black">Q = λm</p></div>' +
                '<div class="p-4 bg-white border rounded-2xl shadow-sm"><p class="text-[10px] mb-1">Hóa hơi</p><p class="font-black">Q = Lm</p></div>' +
            '</div>' +
            '<div class="bg-red-50 p-4 rounded-2xl border border-red-100 text-xs">' +
                '<p class="font-bold text-red-600 underline mb-1">🔎 Giải thích cực quan trọng:</p>' +
                '<p class="italic">Trong quá trình chuyển thể: <b>Nhiệt độ không đổi</b>, nhưng nội năng thay đổi (phá vỡ liên kết, tăng khoảng cách).</p>' +
                '<p class="mt-2">⚠️ <b>Sai lầm:</b> Quên cộng nhiều giai đoạn khi tính nhiệt lượng tổng.</p>' +
            '</div>' +
        '</section></div>',

    theory2: '<div class="max-w-4xl mx-auto space-y-8 pb-20">' +
        '<h2 class="text-3xl font-black text-blue-600 uppercase border-b-4 border-blue-200 pb-2 italic">⚡ CHƯƠNG 2: KHÍ LÍ TƯỞNG</h2>' +
        
        // 1 & 2. Tính chất & Lượng chất
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 italic">1 & 2. Tính chất & Lượng chất</h3>' +
            '<p class="text-sm italic">Khí không có hình dạng/thể tích riêng, chiếm toàn bộ bình chứa, dễ nén.</p>' +
            '<div class="p-5 bg-slate-900 text-white rounded-3xl font-mono text-center shadow-lg">' +
                '<p class="text-blue-300 text-xs mb-2 uppercase italic">Số mol (n)</p>' +
                '<p class="text-2xl italic font-black">n = m / M</p>' +
            '</div>' +
        '</section>' +

        // 4. Áp suất (PHẦN BỔ SUNG QUAN TRỌNG)
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 italic uppercase">4. Áp suất chất khí</h3>' +
            '<div class="p-5 bg-white rounded-3xl border-2 border-blue-100">' +
                '<p class="text-sm font-bold mb-2">Bản chất vi mô:</p>' +
                '<p class="text-sm italic text-slate-600 leading-relaxed">Sinh ra do va chạm của phân tử khí vào thành bình. Nhiều va chạm + va chạm mạnh → Áp suất lớn.</p>' +
                '<div class="mt-4 p-4 bg-blue-50 rounded-2xl text-center font-mono font-black text-blue-700 italic">' +
                    'p = 1/3 n.m.v²' +
                '</div>' +
            '</div>' +
        '</section>' +

        // 5. Động năng - Nhiệt độ
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 italic uppercase">5. Động năng phân tử & Nhiệt độ</h3>' +
            '<div class="p-5 bg-blue-600 text-white rounded-3xl shadow-xl text-center">' +
                '<p class="text-xs uppercase opacity-80 mb-2">Mối liên hệ vi mô - vĩ mô</p>' +
                '<p class="text-3xl font-mono font-black italic">Ē = 3/2 kT</p>' +
            '</div>' +
            '<p class="text-sm bg-yellow-50 p-4 rounded-2xl border border-yellow-100 italic text-slate-700">' +
                '🔎 <b>Giải thích:</b> Nhiệt độ không phải "độ nóng" chung chung mà là <b>mức độ chuyển động</b> của phân tử. T tăng → phân tử chạy nhanh hơn.' +
            '</p>' +
        '</section>' +

        // 7, 8, 9. Các đẳng quá trình & Phương trình trạng thái
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 italic uppercase">7, 8, 9. Phương trình trạng thái & Clapeyron</h3>' +
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-center italic">' +
                '<div class="p-5 bg-white border rounded-3xl shadow-sm"><p class="text-[10px] mb-2 text-slate-400">TRẠNG THÁI</p><p class="font-black">(p₁V₁)/T₁ = (p₂V₂)/T₂</p></div>' +
                '<div class="p-5 bg-white border-2 border-blue-100 rounded-3xl shadow-sm"><p class="text-[10px] mb-2 text-blue-400">CLAPEYRON</p><p class="font-black text-blue-600">pV = nRT</p></div>' +
            '</div>' +
            '<div class="text-[10px] text-center font-bold text-slate-400 mt-2">T = t + 273 (Kelvin) | R = 8,31 J/mol.K</div>' +
        '</section>' +

        // 10. Chốt bản chất
        '<section class="bg-slate-800 text-white p-6 rounded-3xl italic">' +
            '<h3 class="text-lg font-black mb-4 text-orange-400 uppercase tracking-widest">🎯 CHỐT BẢN CHẤT</h3>' +
            '<ul class="space-y-2 text-sm">' +
                '<li>👉 <b>Áp suất</b> = va chạm phân tử</li>' +
                '<li>👉 <b>Nhiệt độ</b> = tốc độ chuyển động</li>' +
                '<li>👉 <b>Thể tích</b> = không gian chứa</li>' +
            '</ul>' +
        '</section></div>', // SỬA: Đã thêm dấu phẩy ở đây

    theory3: '<div class="max-w-4xl mx-auto space-y-8 pb-20">' +
        '<h2 class="text-3xl font-black text-purple-600 uppercase border-b-4 border-purple-200 pb-2 italic">🧲 CHƯƠNG 3: TỪ TRƯỜNG </h2>' +

        // I & II. Từ trường & Dòng điện
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic">I & II. Từ trường & Dòng điện</h3>' +
            '<div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px]">' +
                '<div class="p-3 bg-purple-50 border border-purple-100 rounded-xl"><b>Dây thẳng:</b> B = (μ.I)/(2π.r)</div>' +
                '<div class="p-3 bg-purple-50 border border-purple-100 rounded-xl"><b>Vòng tròn:</b> B = (μ.I)/(2R)</div>' +
                '<div class="p-3 bg-purple-50 border border-purple-100 rounded-xl"><b>Ống dây:</b> B = μ.n.I</div>' +
            '</div>' +
            '<div class="bg-slate-50 p-3 rounded-2xl text-xs italic">🔎 <b>Giải thích:</b> Từ trường là môi trường truyền tương tác từ. <b>I ↑ → B ↑</b> và <b>r ↑ → B ↓</b>.</div>' +
        '</section>' +

        // III & IV. Lực từ & Chuyển động
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic">III & IV. Lực từ & Lorentz</h3>' +
            '<div class="grid grid-cols-2 gap-3 text-[11px]">' +
                '<div class="p-3 bg-white border rounded-xl"><b>Lực Ampe:</b> F = B.I.l.sinα</div>' +
                '<div class="p-3 bg-white border rounded-xl"><b>Lực Lorentz:</b> f = q.v.B.sinα</div>' +
            '</div>' +
            '<div class="flex justify-around bg-purple-50 p-3 rounded-xl text-[11px] font-mono">' +
                '<span>Bán kính: r = mv/qB</span>' +
                '<span>Chu kỳ: T = 2πm/qB</span>' +
            '</div>' +
        '</section>' +
// PHẦN BỔ SUNG: CÁC QUY TẮC BÀN TAY
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic text-purple-700">✍️ CÁC QUY TẮC BÀN TAY (SỐNG CÒN)</h3>' +
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
                // Nắm tay phải
                '<div class="p-4 bg-white border-2 border-purple-100 rounded-2xl shadow-sm">' +
                    '<p class="font-black text-xs uppercase mb-2 text-purple-600">1. Quy tắc Nắm tay phải</p>' +
                    '<p class="text-[11px] italic mb-2">Dùng cho: Xác định chiều của đường sức từ (B).</p>' +
                    '<ul class="text-[10px] space-y-1 text-slate-600">' +
                        '<li>• <b>Ngón cái:</b> Chỉ chiều dòng điện (I).</li>' +
                        '<li>• <b>4 ngón khum lại:</b> Chỉ chiều đường sức từ (B).</li>' +
                    '</ul>' +
                '</div>' +
                // Bàn tay trái
                '<div class="p-4 bg-slate-900 text-white rounded-2xl shadow-lg">' +
                    '<p class="font-black text-xs uppercase mb-2 text-yellow-400">2. Quy tắc Bàn tay trái</p>' +
                    '<p class="text-[11px] italic mb-2 opacity-80">Dùng cho: Xác định Lực Từ (F) hoặc Lực Lorentz (f).</p>' +
                    '<ul class="text-[10px] space-y-1 opacity-90">' +
                        '<li>• <b>Lòng bàn tay:</b> Hứng các đường sức từ (B).</li>' +
                        '<li>• <b>Từ cổ tay đến ngón giữa:</b> Chiều dòng điện (I) hoặc vận tốc (v).</li>' +
                        '<li>• <b>Ngón cái (90°):</b> Chỉ chiều của Lực (F).</li>' +
                    '</ul>' +
                    '<p class="text-[9px] mt-2 text-red-400 font-bold">⚠️ Lưu ý: Với hạt âm (electron), lực Lorentz ngược chiều ngón cái!</p>' +
                '</div>' +
            '</div>' +
        '</section>' +
        // V & VI. Từ thông & Cảm ứng
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic">V & VI. Từ thông & Cảm ứng điện từ</h3>' +
            '<p class="text-sm"><b>Từ thông:</b> Φ = B.S.cosα (Wb)</p>' +
            '<div class="bg-red-50 p-4 border-l-4 border-red-500 rounded-r-xl">' +
                '<p class="text-xs font-bold text-red-600 underline">Định luật Faraday: E = -ΔΦ/Δt</p>' +
                '<p class="text-[10px] mt-1 italic"><b>Định luật Lenz:</b> Dòng điện cảm ứng sinh ra có chiều chống lại sự thay đổi từ thông.</p>' +
            '</div>' +
        '</section>' +

        // VII -> IX. Điện xoay chiều & Công suất
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic">VII -> IX. Điện xoay chiều</h3>' +
            '<div class="p-3 bg-purple-600 text-white rounded-2xl shadow-md text-center font-mono text-xs">' +
                'i = I₀.cos(ωt + φ) | I = I₀/√2 | U = U₀/√2' +
            '</div>' +
            '<div class="grid grid-cols-2 gap-3 text-xs">' +
                '<div class="p-3 border rounded-xl"><b>Mạch RLC:</b> R (cùng pha), L (sớm pha), C (trễ pha)</div>' +
                '<div class="p-3 border rounded-xl bg-slate-900 text-purple-200"><b>Công suất:</b> P = U.I.cosφ</div>' +
            '</div>' +
        '</section>' +

// X -> XII. Máy biến áp & Sóng điện từ
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic">X -> XII. Máy biến áp & Sóng điện từ</h3>' +
            '<div class="space-y-3">' +
                '<div class="p-3 bg-white border-2 border-dashed border-purple-200 rounded-xl text-xs">' +
                    '<b>Máy biến áp:</b> U₁/U₂ = N₁/N₂ = I₂/I₁' +
                '</div>' +
                '<div class="p-4 bg-blue-50 border border-blue-100 rounded-2xl shadow-inner">' +
                    '<p class="font-black text-xs text-blue-700 uppercase mb-2 italic">📡 Sóng điện từ</p>' +
                    '<ul class="text-[10px] space-y-1 text-slate-700">' +
                        '<li>• Là sự lan truyền của điện từ trường biến thiên trong không gian.</li>' +
                        '<li>• <b>Đặc điểm:</b> Sóng ngang, lan truyền được trong chân không với v = c = 3.10⁸ m/s.</li>' +
                        '<li>• <b>Véc tơ:</b> E, B và v luôn vuông góc đôi một (E, B cùng pha).</li>' +
                        '<li>• <b>Thang sóng:</b> Vô tuyến > Hồng ngoại > Ánh sáng nhìn thấy > Tử ngoại > Rơn-ghen > Gamma.</li>' +
                    '</ul>' +
                '</div>' +
            '</div>' +
        '</section>' +
  // LƯU Ý CHƯƠNG 3 - BẪY TOÁN HỌC
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic text-purple-700 border-t-2 border-purple-100 pt-4">⚠️ LƯU Ý "SỐNG CÒN" (CHƯƠNG 3)</h3>' +
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
                '<div class="p-4 bg-red-50 border-2 border-red-200 rounded-2xl text-[11px]">' +
                    '<p class="font-black text-red-600 mb-1 uppercase">1. LỖI QUÊN ĐẠO HÀM:</p>' +
                    '<p class="italic text-slate-700">Suất điện động cảm ứng <b>e = -Φ\'(t)</b>. Nếu đề cho Φ biến thiên theo hàm bậc nhất (at + b) thì e là hằng số, nhưng nếu Φ là hàm bậc hai hoặc hàm cos, cậu <b>BẮT BUỘC</b> phải lấy đạo hàm để tìm e tại thời điểm t.</p>' +
                '</div>' +
                '<div class="p-4 bg-purple-50 rounded-2xl text-[11px]">' +
                    '<p class="font-black mb-1">2. Đừng nhầm góc α:</p>' +
                    '<p class="italic text-slate-600">Trong Φ = BScosα, <b>α là góc hợp bởi B và pháp tuyến n</b>. Nếu đề cho B hợp với mặt phẳng khung dây góc β, thì α = 90° - β. Nhầm chỗ này là đi tông cả bài!</p>' +
                '</div>' +
            '</div>' +
            '<div class="bg-slate-900 text-purple-300 p-3 rounded-xl text-[10px] italic text-center">' +
                '👉 <b>Mẹo nhanh:</b> Trục cuộn dây trùng với pháp tuyến. Nếu B song song trục dây -> α = 0° -> cosα = 1.' +
            '</div>' +
        '</section>'+
    '</div>', // Đóng div tổng của theory3
theory4: '<div class="max-w-4xl mx-auto space-y-8 pb-20">' +
        '<h2 class="text-3xl font-black text-red-600 uppercase border-b-4 border-red-200 pb-2 italic">☢️ CHƯƠNG 4: VẬT LÍ HẠT NHÂN (FULL)</h2>' +

        // I. Cấu tạo hạt nhân
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic">I. Cấu tạo hạt nhân</h3>' +
            '<div class="p-4 bg-white border-2 border-red-50 rounded-2xl shadow-sm">' +
                '<p class="text-sm mb-2 italic">Hạt nhân gồm các hạt <b>Nucleon</b>: Proton (p) mang điện (+) và Nơtron (n) không mang điện.</p>' +
                '<div class="bg-slate-900 text-white p-4 rounded-xl font-mono text-center text-xl">' +
                    '<sup>A</sup><sub>Z</sub>X' +
                '</div>' +
                '<p class="text-[10px] mt-2 text-center text-slate-500 font-bold uppercase tracking-wider">A: Số khối | Z: Số Proton | N = A - Z: Số Nơtron</p>' +
            '</div>' +
        '</section>' +

        // III. Năng lượng liên kết
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic">II & III. Lực hạt nhân & Năng lượng liên kết</h3>' +
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
                '<div class="p-4 bg-red-50 border border-red-100 rounded-2xl">' +
                    '<p class="text-xs font-bold text-red-700 underline mb-1 italic">Độ hụt khối (Δm):</p>' +
                    '<p class="font-mono text-sm">Δm = Z.m<sub>p</sub> + N.m<sub>n</sub> - m<sub>hn</sub></p>' +
                '</div>' +
                '<div class="p-4 bg-red-600 text-white rounded-2xl shadow-lg">' +
                    '<p class="text-xs font-bold underline mb-1 italic">Năng lượng liên kết (E<sub>lk</sub>):</p>' +
                    '<p class="font-mono text-sm">E = Δm.c²</p>' +
                '</div>' +
            '</div>' +
            '<div class="bg-yellow-50 p-3 rounded-xl border border-yellow-200 text-[11px] italic">' +
                '🔎 <b>Giải thích:</b> Khối lượng "mất đi" chính là năng lượng dùng để gắn kết các hạt. <b>Năng lượng liên kết riêng (E/A)</b> càng lớn thì hạt nhân càng bền vững.' +
            '</div>' +
        '</section>' +

        // V. PHÓNG XẠ (BẢN ĐẦY ĐỦ)
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic text-red-700">V. PHÓNG XẠ</h3>' +
            
            // Các loại tia
            '<div class="grid grid-cols-2 md:grid-cols-4 gap-2 text-[10px] font-bold text-center">' +
                '<div class="p-2 bg-white border rounded-lg text-orange-600">Tia α (He²⁺)<br><span class="font-normal text-slate-500 italic">Lệch ít về cực (-)</span></div>' +
                '<div class="p-2 bg-white border rounded-lg text-blue-600">Tia β⁻ (e⁻)<br><span class="font-normal text-slate-500 italic">Lệch mạnh về cực (+)</span></div>' +
                '<div class="p-2 bg-white border rounded-lg text-green-600">Tia β⁺ (e⁺)<br><span class="font-normal text-slate-500 italic">Lệch mạnh về cực (-)</span></div>' +
                '<div class="p-2 bg-slate-800 border rounded-lg text-white">Tia γ (Sóng ĐT)<br><span class="font-normal text-slate-400 italic">Không bị lệch</span></div>' +
            '</div>' +

            // Định luật & Chu kỳ bán rã
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">' +
                '<div class="p-4 bg-slate-900 text-white rounded-2xl shadow-xl">' +
                    '<p class="text-[10px] text-red-400 font-black uppercase mb-2 italic">3. Định luật phóng xạ</p>' +
                    '<div class="space-y-2 font-mono text-sm text-center">' +
                        '<p class="text-lg">N = N₀ . e<sup>-λt</sup></p>' +
                        '<p class="text-lg">m = m₀ . e<sup>-λt</sup></p>' +
                    '</div>' +
                    '<p class="text-[9px] mt-2 text-slate-400 italic text-center">Trong đó: λ là hằng số phóng xạ đặc trưng cho chất.</p>' +
                '</div>' +

                '<div class="p-4 bg-white border-2 border-red-100 rounded-2xl shadow-sm">' +
                    '<p class="text-[10px] text-red-600 font-black uppercase mb-2 italic">4. Chu kỳ bán rã (T)</p>' +
                    '<div class="bg-red-50 p-3 rounded-xl text-center mb-2">' +
                        '<p class="font-mono text-lg font-bold text-red-700">T = ln2 / λ ≈ 0,693 / λ</p>' +
                    '</div>' +
                    '<ul class="text-[10px] space-y-1 text-slate-600 italic">' +
                        '<li>• Là thời gian để <b>1/2</b> số hạt nhân phân rã.</li>' +
                        '<li>• Sau <b>n</b> chu kỳ: N = N₀ / 2ⁿ</li>' +
                    '</ul>' +
                '</div>' +
            '</div>' +

            '<div class="bg-yellow-50 p-3 rounded-xl border border-yellow-200 text-[11px] italic">' +
                '🔎 <b>Giải thích:</b> Phóng xạ là quá trình <b>tự phát</b> và <b>không điều khiển được</b>. Dù cậu có đun nóng hay nén áp suất, chu kỳ bán rã $T$ của một chất vẫn không bao giờ thay đổi.' +
            '</div>' +
        '</section>' +
        // VIII. An toàn phóng xạ
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic text-red-700 underline">⚠️ VIII. AN TOÀN PHÓNG XẠ</h3>' +
            '<div class="p-5 bg-gradient-to-br from-red-600 to-orange-600 text-white rounded-3xl shadow-xl">' +
                '<p class="text-xs font-black uppercase mb-3">3 Nguyên tắc cốt lõi (Radiation Safety):</p>' +
                '<div class="grid grid-cols-1 gap-3 text-[11px]">' +
                    '<div class="flex items-center space-x-3 bg-white/10 p-2 rounded-xl"><b>1. Thời gian:</b> Giảm tối đa thời gian tiếp xúc.</div>' +
                    '<div class="flex items-center space-x-3 bg-white/10 p-2 rounded-xl"><b>2. Khoảng cách:</b> Tăng khoảng cách xa nguồn phóng xạ.</div>' +
                    '<div class="flex items-center space-x-3 bg-white/10 p-2 rounded-xl"><b>3. Che chắn:</b> Dùng vật liệu nặng như Chì (Pb), Bê tông dày.</div>' +
                '</div>' +
                '<p class="mt-4 text-[10px] italic border-t border-white/20 pt-2">🔎 <b>Lưu ý:</b> Đơn vị liều sinh học là <b>Sievert (Sv)</b> - phản ánh mức độ nguy hại trực tiếp lên mô sống.</p>' +
            '</div>' +
        '</section>' +
        
        // Phân hạch & Nhiệt hạch
        '<section class="bg-slate-800 text-white p-6 rounded-3xl italic">' +
            '<h3 class="text-lg font-black mb-4 text-yellow-400 uppercase tracking-widest italic">🎯 PHÂN HẠCH & NHIỆT HẠCH</h3>' +
            '<ul class="space-y-3 text-[11px]">' +
                '<li>👉 <b>Phân hạch:</b> Hạt nhân nặng (U235) tách thành các hạt nhẹ hơn. Tỏa năng lượng lớn + phản ứng dây chuyền.</li>' +
                '<li>👉 <b>Nhiệt hạch:</b> Hai hạt rất nhẹ (H, D, T) hợp thành hạt nặng hơn. Cần nhiệt độ cực cao (~triệu độ).</li>' +
            '</ul>' +
        '</section>+</div>'+
    // LƯU Ý CHƯƠNG 4 - BẪY ĐỀ THI
        '<section class="space-y-4">' +
            '<h3 class="font-bold text-lg text-slate-800 uppercase italic text-red-700 border-t-2 border-red-100 pt-4">⚠️ LƯU Ý "SỐNG CÒN" (CHƯƠNG 4)</h3>' +
            '<div class="space-y-3">' +
                '<div class="p-4 bg-white border-2 border-red-200 rounded-2xl shadow-sm">' +
                    '<p class="font-black text-xs text-red-600 mb-1 uppercase">1. Bẫy "Đã phân rã" vs "Còn lại":</p>' +
                    '<ul class="text-[11px] space-y-1 text-slate-600">' +
                        '<li>• Số hạt <b>Còn lại</b>: N = N₀ . e<sup>-λt</sup></li>' +
                        '<li>• Số hạt <b>Đã phân rã</b>: ΔN = N₀ - N = N₀(1 - e<sup>-λt</sup>)</li>' +
                        '<li class="text-blue-600 font-bold italic">=> Đề hỏi "số hạt đã biến thành chất khác" tức là hỏi ΔN!</li>' +
                    '</ul>' +
                '</div>' +
                '<div class="p-4 bg-yellow-50 border border-yellow-200 rounded-2xl text-[11px]">' +
                    '<p class="font-black mb-1 italic">2. Đơn vị năng lượng:</p>' +
                    '<p>Thường dùng <b>MeV</b>. Nhớ quy đổi: 1 u = 931,5 MeV/c². Khi tính E = Δm.c², nếu Δm dùng đơn vị "u" thì chỉ cần nhân 931,5 là ra MeV.</p>' +
                '</div>' +
                '<div class="p-4 bg-slate-800 text-white rounded-2xl text-[11px]">' +
                    '<p class="font-black text-yellow-400 mb-1">3. Bản chất tia phóng xạ:</p>' +
                    '<p class="italic text-slate-300">Tia γ là sóng điện từ nên <b>không mang điện</b> -> Không bị lệch trong điện trường/từ trường. Tia α và β có điện tích nên luôn bị lệch.</p>' +
                '</div>' +
            '</div>' +
        '</section>'
}; // SỬA: Đã thêm dấu đóng ngoặc nhọn ở đây

// --- 2. LOGIC HỆ THỐNG ---
function showSection(id) {
    var contents = document.getElementsByClassName('content-section');
    for (var i = 0; i < contents.length; i++) contents[i].classList.remove('active');
    
    var links = document.getElementsByClassName('nav-link');
    for (var j = 0; j < links.length; j++) links[j].classList.remove('active');
    
    var target = document.getElementById(id);
    if (target) {
        target.classList.add('active');
        if (id === 'theory-1') target.innerHTML = physicsData.theory1;
        if (id === 'theory-2') target.innerHTML = physicsData.theory2;
        // SỬA: Bổ sung dòng này để Chương 3 hiển thị
        if (id === 'theory-3') target.innerHTML = physicsData.theory3;
        if (id === 'theory-4') target.innerHTML = physicsData.theory4;
    }
}
// Các phần Pomodoro và Vault bên dưới giữ nguyên...