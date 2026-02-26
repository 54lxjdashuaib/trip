const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json({ limit: '100mb' })); 
app.use(express.urlencoded({ limit: '100mb', extended: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 测试接口
app.get('/', (req, res) => {
  res.send('易宿酒店预订平台后端服务运行成功！');
});

// 启动后端服务
app.listen(port, () => {
  console.log(`后端服务运行在：http://localhost:${port}`);
});

// 模拟酒店数据
const hotelList = [
  { 
    id: 1, 
    name: "上海陆家嘴玥酒店", 
    address: "上海市浦东新区陆家嘴环路1000号", 
    star: 5, 
    roomType: ["豪华大床房", "行政套房"], 
    price: 899,
    rooms: [
      { type: "豪华大床房", price: 899 },
      { type: "行政套房", price: 1299 }
    ],
    openTime: "2021-01",
    scenic: ["东方明珠", "外滩"],
    discount: "节日优惠8折",
    score: 4.8,
    city: "shanghai",
    image: "/pic/1.jpg" 
  },
  { 
    id: 2, 
    name: "艺龙安悦酒店", 
    address: "上海市静安区南京西路1266号", 
    star: 4, 
    roomType: ["标准双床房", "商务大床房"], 
    price: 599,
    rooms: [
      { type: "标准双床房", price: 599 },
      { type: "商务大床房", price: 699 }
    ],
    openTime: "2020-05",
    scenic: ["静安寺", "人民广场"],
    discount: "连住2晚减100",
    score: 4.6,
    city: "shanghai",
    image: "/pic/2.jpg" 
  },
  { 
    id: 3, 
    name: "广州天河城艺龙酒店", 
    address: "广州市天河区天河路208号", 
    star: 4, 
    roomType: ["江景房", "亲子房"], 
    price: 799,
    rooms: [
      { type: "江景房", price: 799 },
      { type: "亲子房", price: 999 }
    ],
    openTime: "2019-10",
    scenic: ["广州塔", "珠江新城"],
    discount: "周末不加价",
    score: 4.7,
    city: "guangzhou",
    image: "/pic/3.jpg"  
  }
];

// 模拟酒店审核状态
const hotelAudit = [
  { id: 1, status: "approved", reason: "" }, 
  { id: 2, status: "approved", reason: "" },
  { id: 3, status: "approved", reason: "" } 
];

// 模拟用户数据
const userList = [
  { id: 1, username: "admin", password: "123456", role: "admin" },
  { id: 2, username: "merchant1", password: "123456", role: "merchant" }
];

// 接口：获取所有酒店列表
app.get('/api/hotel/list', (req, res) => {
  const { city, star } = req.query;
  const hotelListWithCity = hotelList.map(hotel => {
    if (hotel.city) return { ...hotel }; 
    if (hotel.address.includes('上海')) return { ...hotel, city: 'shanghai' };
    if (hotel.address.includes('广州')) return { ...hotel, city: 'guangzhou' };
    if (hotel.address.includes('北京')) return { ...hotel, city: 'beijing' };
    if (hotel.address.includes('深圳')) return { ...hotel, city: 'shenzhen' };
    return { ...hotel, city: 'shanghai' };
  });

  let filteredHotels = hotelListWithCity;
  if (city) {
    filteredHotels = filteredHotels.filter(hotel => hotel.city === city);
    console.log(`城市${city}筛选后，剩余酒店：`, filteredHotels.length);
  }
  if (star && star.trim() !== "") { 
    const starNum = parseInt(star);
    console.log("要筛选的星级（数字）：", starNum);
    console.log("所有酒店的星级：", filteredHotels.map(h => ({id:h.id, name:h.name, star:h.star})));
    
    filteredHotels = filteredHotels.filter(hotel => {
      const hotelStar = parseInt(hotel.star) || 0;
      return hotelStar === starNum;
    });
    console.log(`星级${starNum}筛选后，剩余酒店：`, filteredHotels.length);
  }

  res.json({
    code: 200,
    msg: "获取酒店列表成功",
    data: filteredHotels
  });
});

// 接口：根据id获取酒店详情
app.get('/api/hotel/detail/:id', (req, res) => {
  const hotelId = parseInt(req.params.id);
  const hotel = hotelList.find(item => item.id === hotelId);
  if (hotel) {
    res.json({
      code: 200,
      msg: "获取酒店详情成功",
      data: hotel
    });
  } else {
    res.json({
      code: 404,
      msg: "未找到该酒店"
    });
  }
});

// 接口：用户登录
app.post('/api/user/login', (req, res) => {
  const { username, password } = req.body;
  const user = userList.find(u => u.username === username && u.password === password);
  if (user) {
    res.json({
      code: 200,
      msg: "登录成功",
      data: {
        id: user.id,
        username: user.username,
        role: user.role
      }
    });
  } else {
    res.json({
      code: 400,
      msg: "账号或密码错误"
    });
  }
});

// 接口：用户注册
app.post('/api/user/register', (req, res) => {
  const { username, password, role } = req.body;

  // 检查账号是否已存在
  const exists = userList.find(u => u.username === username);
  if (exists) {
    return res.json({
      code: 400,
      msg: "该账号已被注册"
    });
  }

  const newUser = {
    id: userList.length + 1,
    username,
    password,
    role: role || "merchant"
  };
  userList.push(newUser);

  res.json({
    code: 200,
    msg: "注册成功",
    data: newUser
  });
});

// 接口：获取酒店审核列表
app.get('/api/hotel/audit/list', (req, res) => {
  // 把酒店列表和审核状态合并，返回给前端
  const auditList = hotelList.map(hotel => {
    // 找到对应的审核状态，没有的话默认 pending
    const audit = hotelAudit.find(a => a.id === hotel.id) || { status: 'pending' };
    return {
      ...hotel,
      status: audit.status // 审核状态合并
    };
  });

  res.json({
    code: 200,
    msg: "获取审核列表成功",
    data: auditList
  });
});

// 接口：更新酒店审核状态
app.put('/api/hotel/audit/:id', (req, res) => {
  const hotelId = parseInt(req.params.id);
  const { status, reason } = req.body; 

  const auditIndex = hotelAudit.findIndex(a => a.id === hotelId);
  if (auditIndex === -1) {
    hotelAudit.push({ id: hotelId, status: status, reason: reason || '' });
  } else {
    hotelAudit[auditIndex] = { ...hotelAudit[auditIndex], status: status, reason: reason || '' };
  }

  res.json({ code: 200, msg: "更新审核状态成功", data: hotelAudit.find(a => a.id === hotelId) });
});

// 接口：新增酒店
app.post('/api/hotel/add', (req, res) => {
  const newHotel = {
    id: hotelList.length + 1,
    name: req.body.name,
    address: req.body.address,
    city: req.body.city,
    star: parseInt(req.body.star),
    openTime: req.body.openTime,
    image: req.body.image || "", 
    rooms: req.body.rooms || [],
    price: parseInt(req.body.rooms[0]?.price) || 0,
    status: "pending"
  };
  hotelList.push(newHotel);
  hotelAudit.push({ id: newHotel.id, status: 'pending' });
  res.json({ code: 200, msg: "新增成功", data: newHotel });
});

// 接口：编辑酒店
app.put('/api/hotel/edit/:id', (req, res) => {
  const hotelId = parseInt(req.params.id);
  const updateData = req.body;

  // 找到要编辑的酒店
  const hotelIndex = hotelList.findIndex(item => item.id === hotelId);
  if (hotelIndex === -1) {
    return res.json({
      code: 404,
      msg: "未找到该酒店"
    });
  }

  // 更新酒店信息
  hotelList[hotelIndex] = {
    ...hotelList[hotelIndex],
    ...updateData
  };

  res.json({
    code: 200,
    msg: "编辑酒店成功",
    data: hotelList[hotelIndex]
  });
});