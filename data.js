const LESSONS={1:'Huruf Pinyin',2:'Nada Mandarin',3:'Kata Ganti',4:'Kata Kerja 1',5:'Kata Kerja 2',6:'Kata Benda',7:'Keterangan Waktu 1',8:'Penanggalan',9:'Keterangan Waktu 2',10:'Jam',11:'Keterangan Tempat',13:'Warna',14:'Kata Tanya'};
const raw={
3:`我|wǒ|Saya
你|nǐ|Kamu
它|tā|Dia (benda/hewan)
他|tā|Dia (laki-laki)
她|tā|Dia (perempuan)
我们|wǒmen|Kita/kami
你们|nǐmen|Kalian
他们|tāmen|Mereka
先生|xiānsheng|Tuan
太太|tàitai|Nyonya
小姐|xiǎojiě|Nona
谢谢|xièxie|Terima kasih
不客气|bú kèqi|Sama-sama
对不起|duìbuqǐ|Maaf
没关系|méiguānxi|Tidak apa-apa
再见|zàijiàn|Sampai jumpa
欢迎|huānyíng|Selamat datang`,
4:`买|mǎi|Membeli
卖|mài|Menjual
问|wèn|Bertanya
吃|chī|Makan
喝|hē|Minum
起床|qǐchuáng|Bangun tidur
洗澡|xǐzǎo|Mandi
睡觉|shuìjiào|Tidur
走|zǒu|Berjalan/pergi
去|qù|Pergi
住|zhù|Tinggal
来|lái|Datang
学习|xuéxí|Belajar
见面|jiànmiàn|Bertemu
看|kàn|Melihat
做|zuò|Melakukan
坐|zuò|Duduk
站|zhàn|Berdiri
说|shuō|Berbicara
开|kāi|Membuka
要|yào|Mau/akan
刷牙|shuāyá|Menyikat gigi
洗脸|xǐliǎn|Mencuci muka
有|yǒu|Mempunyai
关|guān|Menutup`,
5:`开始|kāishǐ|Memulai
明白|míngbai|Mengerti
上班|shàngbān|Pergi bekerja
下班|xiàbān|Pulang bekerja
上课|shàngkè|Masuk kelas
下课|xiàkè|Selesai kelas
作业|zuòyè|PR
放|fàng|Meletakkan
寄|jì|Mengirim
开车|kāichē|Menyetir
骑|qí|Mengendarai
抱|bào|Memeluk
收|shōu|Menerima
搬|bān|Pindah
扫地|sǎodì|Menyapu
拖地|tuōdì|Mengepel
唱歌|chànggē|Menyanyi
送|sòng|Mengirim/memberi
帮助|bāngzhù|Membantu
写|xiě|Menulis
解释|jiěshì|Menjelaskan
拍照|pāizhào|Memotret
拿|ná|Mengambil
躺|tǎng|Berbaring
想|xiǎng|Memikirkan/merindukan`,
6:`书|shū|Buku
笔|bǐ|Pena
手机|shǒujī|HP
垃圾桶|lājītǒng|Tong sampah
扫把|sàobǎ|Sapu
拖把|tuōbǎ|Alat pel
床|chuáng|Ranjang
衣柜|yīguì|Lemari
毛巾|máojīn|Handuk
衣服|yīfu|Baju
凉鞋|liángxié|Sandal
鞋子|xiézi|Sepatu
椅子|yǐzi|Kursi
桌子|zhuōzi|Meja
钱|qián|Uang
沙发|shāfā|Sofa
电脑|diànnǎo|Komputer
时钟|shízhōng|Jam dinding
食物|shíwù|Makanan
米饭|mǐfàn|Nasi
饮料|yǐnliào|Minuman
镜子|jìngzi|Cermin`,
7:`现在|xiànzài|Sekarang
上个星期|shàng ge xīngqī|Minggu lalu
这个星期|zhè ge xīngqī|Minggu ini
下个星期|xià ge xīngqī|Minggu depan
上个月|shàng ge yuè|Bulan lalu
这个月|zhè ge yuè|Bulan ini
下个月|xià ge yuè|Bulan depan
去年|qùnián|Tahun lalu
今年|jīnnián|Tahun ini
明年|míngnián|Tahun depan
前天|qiántiān|Kemarin lusa
昨天|zuótiān|Kemarin
今天|jīntiān|Hari ini
明天|míngtiān|Besok
后天|hòutiān|Besok lusa
刚|gāng|Tadi
刚才|gāngcái|Baru saja
年|nián|Tahun
月|yuè|Bulan
天|tiān|Hari
星期|xīngqī|Minggu
小时|xiǎoshí|Jam (durasi)`,
8:`星期一|xīngqī yī|Senin
星期二|xīngqī èr|Selasa
星期三|xīngqī sān|Rabu
星期四|xīngqī sì|Kamis
星期五|xīngqī wǔ|Jumat
星期六|xīngqī liù|Sabtu
星期日|xīngqī rì|Minggu (hari)
一月|yī yuè|Januari
二月|èr yuè|Februari
三月|sān yuè|Maret
号|hào|Tanggal (lisan)
日|rì|Tanggal (tertulis)`,
9:`早上|zǎoshang|Pagi
早上好|zǎoshang hǎo|Selamat pagi
早安|zǎo'ān|Selamat pagi
早餐|zǎocān|Sarapan
早饭|zǎofàn|Sarapan
上午|shàngwǔ|Pagi menjelang siang
上午好|shàngwǔ hǎo|Selamat pagi
中午|zhōngwǔ|Tengah hari
中午好|zhōngwǔ hǎo|Selamat siang
午安|wǔ'ān|Selamat siang
午饭|wǔfàn|Makan siang
午餐|wǔcān|Makan siang
下午|xiàwǔ|Sore
下午好|xiàwǔ hǎo|Selamat sore
下午茶|xiàwǔchá|Teh sore
晚上|wǎnshang|Malam
晚上好|wǎnshang hǎo|Selamat malam (sapaan)
晚安|wǎn'ān|Selamat malam (sebelum tidur)
晚饭|wǎnfàn|Makan malam
晚餐|wǎncān|Makan malam
半夜|bànyè|Tengah malam
凌晨|língchén|Dini hari`,
10:`时间|shíjiān|Waktu
点|diǎn|Pukul
分钟|fēnzhōng|Menit
秒|miǎo|Detik
刻|kè|Seperempat jam
半|bàn|Setengah
差|chà|Kurang`,
11:`办公室|bàngōngshì|Kantor
车站|chēzhàn|Terminal/stasiun
大学|dàxué|Universitas
电影院|diànyǐngyuàn|Bioskop
饭馆|fànguǎn|Rumah makan
火车站|huǒchēzhàn|Stasiun kereta api
咖啡馆|kāfēiguǎn|Kafe
旅馆|lǚguǎn|Hotel
商店|shāngdiàn|Toko
市场|shìchǎng|Pasar
宿舍|sùshè|Asrama
学校|xuéxiào|Sekolah
药房|yàofáng|Apotek
医院|yīyuàn|Rumah sakit
银行|yínháng|Bank
家|jiā|Rumah
商场|shāngchǎng|Pusat perbelanjaan
飞机场|fēijīchǎng|Bandara
图书馆|túshūguǎn|Perpustakaan
公园|gōngyuán|Taman
工厂|gōngchǎng|Pabrik`,
13:`白色|báisè|Putih
黑色|hēisè|Hitam
粉红色|fěnhóngsè|Merah muda
橙色|chéngsè|Oranye
紫色|zǐsè|Ungu
绿色|lǜsè|Hijau
黄色|huángsè|Kuning
红色|hóngsè|Merah
金色|jīnsè|Emas
银色|yínsè|Perak
靛色|diànsè|Nila
灰色|huīsè|Abu-abu
棕色|zōngsè|Cokelat
咖啡色|kāfēisè|Cokelat kopi
蓝色|lánsè|Biru`,
14:`谁|shéi|Siapa
什么|shénme|Apa
什么时候|shénme shíhou|Kapan
哪里|nǎli|Di mana
哪儿|nǎr|Di mana
为什么|wèishénme|Mengapa
怎么|zěnme|Bagaimana
多少|duōshǎo|Berapa banyak`};
const INITIAL_WORDS=Object.entries(raw).flatMap(([b,txt])=>txt.split('\n').map((s,i)=>{let [h,p,m]=s.split('|');return {id:'b'+b+'-'+i,h,p,m,category:'BAB '+b+' — '+LESSONS[b],active:false,stage:0,due:0,wrong:0}}));
const INITIAL_GRAMMAR=[
[3,'shì — identitas','Subjek + shì + kata benda','Wǒ shì xuéshēng','我是学生','Saya seorang murid'],[3,'de — kepemilikan','Pemilik + de + benda','Nǐ de shǒujī','你的手机','HP kamu'],[3,'ma — pertanyaan','Pernyataan + ma','Nǐ shì tā de dìdi ma','你是他的弟弟吗','Apakah kamu adik laki-lakinya?'],[4,'S + P + O','Subjek + kata kerja + objek','Tāmen chī ròu','他们吃肉','Mereka makan daging'],[4,'yào','Subjek + yào + kata kerja','Tā yào xué Zhōngwén','他要学中文','Dia mau belajar Mandarin'],[5,'le','Subjek + kata kerja + le + objek','Wǒ chī le zǎofàn','我吃了早饭','Saya sudah sarapan'],[5,'yǐjīng','Subjek + yǐjīng + frasa kerja + le','Tā yǐjīng gōngzuò le','他已经工作了','Dia sudah bekerja'],[6,'yǒu','Subjek + yǒu + objek','Wǒ yǒu shǒujī','我有手机','Saya punya HP'],[6,'méiyǒu','Subjek + méiyǒu + objek','Wǒ méiyǒu shǒujī','我没有手机','Saya tidak punya HP'],[7,'Waktu dan tempat','Subjek + waktu + tempat + kata kerja + objek','Tāmen xiànzài zài jiā kàn diànyǐng','他们现在在家看电影','Mereka sekarang menonton film di rumah'],[7,'Durasi','Subjek + kata kerja + tempat + durasi','Wǒ zhù zài Zhōngguó sān nián le','我住在中国三年了','Saya sudah tinggal di China selama tiga tahun'],[8,'Penanggalan','Tahun + bulan + tanggal + hari','Èr líng èr líng nián liù yuè shíqī hào xīngqī sān','二零二零年六月十七号星期三','Rabu, 17 Juni 2020'],[10,'Jam','Angka + diǎn + bàn','Bā diǎn bàn','八点半','Pukul 8.30'],[11,'zài','Subjek + zài + tempat + kata kerja + objek','Wǒ zài fànguǎn chīfàn','我在饭馆吃饭','Saya makan di restoran'],[11,'zhù zài','Subjek + zhù zài + tempat','Wǒmen zhù zài Zhōngguó','我们住在中国','Kami tinggal di China'],[14,'shéi','Subjek + shì + shéi','Nǐ shì shéi','你是谁','Siapa kamu?'],[14,'shénme','Subjek + kata kerja + shénme','Nǐ xuéxí shénme','你学习什么','Kamu belajar apa?'],[14,'shénme shíhou','Subjek + shénme shíhou + kata kerja','Nǐ shénme shíhou lái','你什么时候来','Kamu kapan datang?'],[14,'nǎr','Subjek + kata kerja + nǎr','Nǐ yào qù nǎr','你要去哪儿','Kamu mau pergi ke mana?'],[14,'wèishénme','Subjek + wèishénme + predikat','Nǐ wèishénme xué Zhōngwén','你为什么学中文','Mengapa kamu belajar Mandarin?'],[14,'zěnme','Subjek + zěnme + kata kerja + objek','Nǐ zěnme xuéxí Zhōngwén','你怎么学习中文','Bagaimana kamu belajar Mandarin?'],[14,'duōshǎo','duōshǎo + kata benda','Duōshǎo qián','多少钱','Berapa harganya?']].map((a,i)=>({id:'g'+i,category:'BAB '+a[0]+' — '+LESSONS[a[0]],name:a[1],pattern:a[2],p:a[3],h:a[4],m:a[5]}));
