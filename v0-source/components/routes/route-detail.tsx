"use client"

import { 
  MapPin, 
  Clock, 
  Truck, 
  Package, 
  User, 
  Phone, 
  Navigation,
  CheckCircle2,
  Circle,
  Fuel,
  TrendingUp
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface Stop {
  id: number
  name: string
  address: string
  eta: string
  status: "completed" | "current" | "pending"
  packages?: number
}

interface RouteData {
  id: string
  name: string
  origin: string
  destination: string
  distance: string
  duration: string
  progress: number
  vehicle: {
    plate: string
    type: string
    fuel: number
  }
  driver: {
    name: string
    phone: string
    rating: number
  }
  stops: Stop[]
}

const routeData: Record<string, RouteData> = {
  R001: {
    id: "R001",
    name: "华东专线A",
    origin: "上海仓库",
    destination: "杭州配送中心",
    distance: "180km",
    duration: "2.5h",
    progress: 45,
    vehicle: {
      plate: "沪A12345",
      type: "厢式货车 / 10吨",
      fuel: 65,
    },
    driver: {
      name: "张三",
      phone: "138****8888",
      rating: 4.8,
    },
    stops: [
      { id: 1, name: "上海仓库", address: "上海市浦东新区张江路88号", eta: "08:00", status: "completed", packages: 12 },
      { id: 2, name: "嘉兴站点", address: "嘉兴市南湖区中山路156号", eta: "09:30", status: "completed", packages: 5 },
      { id: 3, name: "桐乡站点", address: "桐乡市振兴路200号", eta: "10:45", status: "current", packages: 8 },
      { id: 4, name: "杭州配送中心", address: "杭州市余杭区仓前街道100号", eta: "12:30", status: "pending", packages: 15 },
    ],
  },
  R002: {
    id: "R002",
    name: "华南干线",
    origin: "深圳仓库",
    destination: "广州配送中心",
    distance: "120km",
    duration: "1.5h",
    progress: 0,
    vehicle: {
      plate: "粤A88888",
      type: "冷藏车 / 8吨",
      fuel: 90,
    },
    driver: {
      name: "李明",
      phone: "139****6666",
      rating: 4.9,
    },
    stops: [
      { id: 1, name: "深圳仓库", address: "深圳市龙华区观澜大道188号", eta: "13:00", status: "pending", packages: 20 },
      { id: 2, name: "东莞站点", address: "东莞市莞城区东正路66号", eta: "13:45", status: "pending", packages: 10 },
      { id: 3, name: "广州配送中心", address: "广州市白云区机场路328号", eta: "14:30", status: "pending", packages: 25 },
    ],
  },
  R003: {
    id: "R003",
    name: "华北配送线",
    origin: "北京仓库",
    destination: "天津港口",
    distance: "150km",
    duration: "2h",
    progress: 0,
    vehicle: {
      plate: "京B55555",
      type: "平板货车 / 15吨",
      fuel: 80,
    },
    driver: {
      name: "王强",
      phone: "137****5555",
      rating: 4.6,
    },
    stops: [
      { id: 1, name: "北京仓库", address: "北京市顺义区天竺镇空港工业区", eta: "09:00", status: "pending", packages: 8 },
      { id: 2, name: "廊坊站点", address: "廊坊市广阳区爱民道89号", eta: "09:50", status: "pending", packages: 12 },
      { id: 3, name: "武清站点", address: "天津市武清区京津路200号", eta: "10:30", status: "pending", packages: 6 },
      { id: 4, name: "天津港口", address: "天津市滨海新区港口路1号", eta: "11:00", status: "pending", packages: 30 },
    ],
  },
  R004: {
    id: "R004",
    name: "西南快线",
    origin: "成都仓库",
    destination: "重庆配送中心",
    distance: "320km",
    duration: "4h",
    progress: 60,
    vehicle: {
      plate: "川A77777",
      type: "厢式货车 / 12吨",
      fuel: 45,
    },
    driver: {
      name: "陈勇",
      phone: "135****4444",
      rating: 4.7,
    },
    stops: [
      { id: 1, name: "成都仓库", address: "成都市青白江区工业集中区88号", eta: "07:00", status: "completed", packages: 18 },
      { id: 2, name: "资阳站点", address: "资阳市雁江区通贤路66号", eta: "08:20", status: "completed", packages: 7 },
      { id: 3, name: "内江站点", address: "内江市市中区建设路100号", eta: "09:30", status: "completed", packages: 9 },
      { id: 4, name: "永川站点", address: "重庆市永川区渝泸大道288号", eta: "10:30", status: "current", packages: 11 },
      { id: 5, name: "重庆配送中心", address: "重庆市江北区五里店200号", eta: "11:00", status: "pending", packages: 20 },
    ],
  },
  R005: {
    id: "R005",
    name: "长三角环线",
    origin: "南京仓库",
    destination: "苏州配送中心",
    distance: "220km",
    duration: "3h",
    progress: 100,
    vehicle: {
      plate: "苏A66666",
      type: "厢式货车 / 8吨",
      fuel: 30,
    },
    driver: {
      name: "赵磊",
      phone: "136****3333",
      rating: 4.5,
    },
    stops: [
      { id: 1, name: "南京仓库", address: "南京市江宁区东山街道888号", eta: "07:30", status: "completed", packages: 14 },
      { id: 2, name: "镇江站点", address: "镇江市京口区解放路50号", eta: "08:20", status: "completed", packages: 8 },
      { id: 3, name: "常州站点", address: "常州市天宁区晋陵路168号", eta: "09:10", status: "completed", packages: 10 },
      { id: 4, name: "无锡站点", address: "无锡市梁溪区中山路99号", eta: "09:55", status: "completed", packages: 12 },
      { id: 5, name: "昆山站点", address: "昆山市玉山镇城中路360号", eta: "10:35", status: "completed", packages: 6 },
      { id: 6, name: "苏州配送中心", address: "苏州市姑苏区干将路1号", eta: "11:00", status: "completed", packages: 18 },
    ],
  },
  R006: {
    id: "R006",
    name: "华中干线",
    origin: "武汉仓库",
    destination: "长沙配送中心",
    distance: "360km",
    duration: "4.5h",
    progress: 30,
    vehicle: {
      plate: "鄂A33456",
      type: "厢式货车 / 10吨",
      fuel: 72,
    },
    driver: {
      name: "刘洋",
      phone: "133****7890",
      rating: 4.7,
    },
    stops: [
      { id: 1, name: "武汉仓库", address: "武汉市东西湖区金银湖路100号", eta: "08:00", status: "completed", packages: 22 },
      { id: 2, name: "咸宁站点", address: "咸宁市咸安区温泉路56号", eta: "09:30", status: "current", packages: 9 },
      { id: 3, name: "岳阳站点", address: "岳阳市岳阳楼区巴陵中路88号", eta: "11:00", status: "pending", packages: 13 },
      { id: 4, name: "长沙配送中心", address: "长沙市雨花区劳动路500号", eta: "12:30", status: "pending", packages: 28 },
    ],
  },
  R007: {
    id: "R007",
    name: "东北快线",
    origin: "沈阳仓库",
    destination: "大连港口",
    distance: "390km",
    duration: "5h",
    progress: 0,
    vehicle: {
      plate: "辽A22789",
      type: "冷藏车 / 15吨",
      fuel: 85,
    },
    driver: {
      name: "孙磊",
      phone: "131****2345",
      rating: 4.6,
    },
    stops: [
      { id: 1, name: "沈阳仓库", address: "沈阳市铁西区兴华南街66号", eta: "14:00", status: "pending", packages: 16 },
      { id: 2, name: "鞍山站点", address: "鞍山市立山区胜利南路80号", eta: "14:50", status: "pending", packages: 10 },
      { id: 3, name: "大连港口", address: "大连市甘井子区港湾街1号", eta: "19:00", status: "pending", packages: 35 },
    ],
  },
  R008: {
    id: "R008",
    name: "西北专线",
    origin: "西安仓库",
    destination: "兰州配送中心",
    distance: "680km",
    duration: "8h",
    progress: 0,
    vehicle: {
      plate: "陕A44123",
      type: "平板货车 / 20吨",
      fuel: 95,
    },
    driver: {
      name: "杨帆",
      phone: "188****6543",
      rating: 4.9,
    },
    stops: [
      { id: 1, name: "西安仓库", address: "西安市经开区凤城四路188号", eta: "06:00", status: "pending", packages: 30 },
      { id: 2, name: "宝鸡站点", address: "宝鸡市金台区宝福路56号", eta: "07:30", status: "pending", packages: 15 },
      { id: 3, name: "天水站点", address: "天水市秦州区民主东路100号", eta: "10:00", status: "pending", packages: 12 },
      { id: 4, name: "定西站点", address: "定西市安定区永定路88号", eta: "12:30", status: "pending", packages: 8 },
      { id: 5, name: "兰州配送中心", address: "兰州市城关区滨河中路200号", eta: "14:00", status: "pending", packages: 20 },
    ],
  },
  R009: {
    id: "R009",
    name: "华东专线B",
    origin: "上海仓库",
    destination: "南京配送中心",
    distance: "290km",
    duration: "3.5h",
    progress: 70,
    vehicle: {
      plate: "沪B67890",
      type: "厢式货车 / 8吨",
      fuel: 50,
    },
    driver: {
      name: "周杰",
      phone: "155****9876",
      rating: 4.8,
    },
    stops: [
      { id: 1, name: "上海仓库", address: "上海市松江区泗泾工业区500号", eta: "09:00", status: "completed", packages: 11 },
      { id: 2, name: "苏州站点", address: "苏州市相城区渭塘路100号", eta: "10:00", status: "completed", packages: 7 },
      { id: 3, name: "无锡站点", address: "无锡市滨湖区太湖大道66号", eta: "10:45", status: "completed", packages: 9 },
      { id: 4, name: "南京配送中心", address: "南京市栖霞区栖霞大道188号", eta: "12:30", status: "pending", packages: 22 },
    ],
  },
  R010: {
    id: "R010",
    name: "珠三角配送",
    origin: "广州仓库",
    destination: "深圳配送中心",
    distance: "130km",
    duration: "2h",
    progress: 100,
    vehicle: {
      plate: "粤B11234",
      type: "厢式货车 / 5吨",
      fuel: 40,
    },
    driver: {
      name: "吴鹏",
      phone: "177****5566",
      rating: 4.7,
    },
    stops: [
      { id: 1, name: "广州仓库", address: "广州市南沙区黄阁镇66号", eta: "08:00", status: "completed", packages: 15 },
      { id: 2, name: "佛山站点", address: "佛山市顺德区容桂街道100号", eta: "08:40", status: "completed", packages: 8 },
      { id: 3, name: "东莞站点", address: "东莞市长安镇振安中路50号", eta: "09:20", status: "completed", packages: 6 },
      { id: 4, name: "惠州站点", address: "惠州市惠城区演达大道88号", eta: "09:50", status: "completed", packages: 5 },
      { id: 5, name: "深圳配送中心", address: "深圳市宝安区沙井街道新沙路500号", eta: "10:00", status: "completed", packages: 18 },
    ],
  },
  R011: {
    id: "R011",
    name: "京沪高速线",
    origin: "北京仓库",
    destination: "上海配送中心",
    distance: "1200km",
    duration: "14h",
    progress: 0,
    vehicle: {
      plate: "京A99001",
      type: "重型货车 / 25吨",
      fuel: 100,
    },
    driver: {
      name: "黄伟",
      phone: "199****1122",
      rating: 5.0,
    },
    stops: [
      { id: 1, name: "北京仓库", address: "北京市大兴区亦庄经济开发区500号", eta: "06:00", status: "pending", packages: 40 },
      { id: 2, name: "济南站点", address: "济南市历城区工业南路168号", eta: "10:00", status: "pending", packages: 20 },
      { id: 3, name: "徐州站点", address: "徐州市鼓楼区淮海西路100号", eta: "12:30", status: "pending", packages: 15 },
      { id: 4, name: "南京站点", address: "南京市江宁区科学园88号", eta: "15:00", status: "pending", packages: 18 },
      { id: 5, name: "苏州站点", address: "苏州市工业园区星湖街328号", eta: "17:00", status: "pending", packages: 12 },
      { id: 6, name: "昆山站点", address: "昆山市开发区前进东路200号", eta: "17:45", status: "pending", packages: 8 },
      { id: 7, name: "上海配送中心", address: "上海市闵行区莘庄工业区600号", eta: "20:00", status: "pending", packages: 50 },
    ],
  },
  R012: {
    id: "R012",
    name: "闽粤专线",
    origin: "厦门仓库",
    destination: "广州配送中心",
    distance: "500km",
    duration: "6h",
    progress: 0,
    vehicle: {
      plate: "闽A55678",
      type: "厢式货车 / 12吨",
      fuel: 88,
    },
    driver: {
      name: "林志强",
      phone: "166****3344",
      rating: 4.8,
    },
    stops: [
      { id: 1, name: "厦门仓库", address: "厦门市海沧区海沧大道1号", eta: "07:00", status: "pending", packages: 25 },
      { id: 2, name: "漳州站点", address: "漳州市芗城区胜利西路100号", eta: "08:00", status: "pending", packages: 10 },
      { id: 3, name: "汕头站点", address: "汕头市金平区海滨路66号", eta: "10:30", status: "pending", packages: 14 },
      { id: 4, name: "广州配送中心", address: "广州市番禺区大石镇汉溪大道300号", eta: "13:00", status: "pending", packages: 30 },
    ],
  },
  R013: {
    id: "R013",
    name: "渝贵通道",
    origin: "重庆仓库",
    destination: "贵阳配送中心",
    distance: "350km",
    duration: "5h",
    progress: 100,
    vehicle: {
      plate: "渝A78900",
      type: "厢式货车 / 10吨",
      fuel: 25,
    },
    driver: {
      name: "谭明",
      phone: "144****7788",
      rating: 4.6,
    },
    stops: [
      { id: 1, name: "重庆仓库", address: "重庆市渝北区两路街道宝圣大道200号", eta: "08:00", status: "completed", packages: 18 },
      { id: 2, name: "綦江站点", address: "重庆市綦江区古南街道文龙街100号", eta: "09:20", status: "completed", packages: 7 },
      { id: 3, name: "贵阳配送中心", address: "贵阳市南明区花果园大道500号", eta: "13:00", status: "completed", packages: 22 },
    ],
  },
  R014: {
    id: "R014",
    name: "中原快线",
    origin: "郑州仓库",
    destination: "洛阳配送中心",
    distance: "160km",
    duration: "2h",
    progress: 55,
    vehicle: {
      plate: "豫A23456",
      type: "厢式货车 / 8吨",
      fuel: 60,
    },
    driver: {
      name: "冯超",
      phone: "182****4455",
      rating: 4.7,
    },
    stops: [
      { id: 1, name: "郑州仓库", address: "郑州市中原区航海西路300号", eta: "10:00", status: "completed", packages: 16 },
      { id: 2, name: "荥阳站点", address: "荥阳市京城路88号", eta: "10:40", status: "completed", packages: 5 },
      { id: 3, name: "巩义站点", address: "巩义市新兴路200号", eta: "11:10", status: "current", packages: 8 },
      { id: 4, name: "洛阳配送中心", address: "洛阳市洛龙区开元大道500号", eta: "12:00", status: "pending", packages: 20 },
    ],
  },
  R015: {
    id: "R015",
    name: "齐鲁干线",
    origin: "济南仓库",
    destination: "青岛港口",
    distance: "370km",
    duration: "4.5h",
    progress: 0,
    vehicle: {
      plate: "鲁A88012",
      type: "冷藏车 / 10吨",
      fuel: 92,
    },
    driver: {
      name: "宋宇",
      phone: "153****9900",
      rating: 4.8,
    },
    stops: [
      { id: 1, name: "济南仓库", address: "济南市历城区港九路100号", eta: "08:00", status: "pending", packages: 20 },
      { id: 2, name: "淄博站点", address: "淄博市张店区共青团路66号", eta: "09:00", status: "pending", packages: 12 },
      { id: 3, name: "潍坊站点", address: "潍坊市奎文区东风东街88号", eta: "10:20", status: "pending", packages: 9 },
      { id: 4, name: "青岛港口", address: "青岛市黄岛区前湾港路168号", eta: "12:30", status: "pending", packages: 35 },
    ],
  },
}

interface RouteDetailProps {
  routeId: string | null
}

export function RouteDetail({ routeId }: RouteDetailProps) {
  const route = routeId ? routeData[routeId] : null

  if (!route) {
    return (
      <div className="p-6 rounded-xl bg-[#141414] border border-[#1f1f1f] h-[calc(100vh-220px)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-[#1a1a1a] flex items-center justify-center">
            <Navigation className="w-6 h-6 text-[#444]" />
          </div>
          <p className="text-[#666] text-sm">选择路线查看详情</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 rounded-xl bg-[#141414] border border-[#1f1f1f] h-[calc(100vh-220px)] overflow-y-auto">
      {/* Route Header */}
      <div className="mb-4 pb-4 border-b border-[#1f1f1f]">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-white">{route.name}</h3>
          <span className="text-xs text-[#666]">{route.id}</span>
        </div>
        
        {/* Progress */}
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-[#888]">配送进度</span>
            <span className="text-primary">{route.progress}%</span>
          </div>
          <Progress value={route.progress} className="h-2 bg-[#252525]" />
        </div>

        {/* Route Overview */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-[#1a1a1a]">
            <div className="flex items-center gap-2 text-xs text-[#666] mb-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>总里程</span>
            </div>
            <span className="text-sm font-medium text-white">{route.distance}</span>
          </div>
          <div className="p-3 rounded-lg bg-[#1a1a1a]">
            <div className="flex items-center gap-2 text-xs text-[#666] mb-1">
              <Clock className="w-3.5 h-3.5" />
              <span>预计时长</span>
            </div>
            <span className="text-sm font-medium text-white">{route.duration}</span>
          </div>
        </div>
      </div>

      {/* Vehicle Info */}
      <div className="mb-4 pb-4 border-b border-[#1f1f1f]">
        <h4 className="text-sm font-medium text-white mb-3">车辆信息</h4>
        <div className="p-3 rounded-lg bg-[#1a1a1a]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Truck className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">{route.vehicle.plate}</p>
              <p className="text-xs text-[#666]">{route.vehicle.type}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Fuel className="w-4 h-4 text-[#666]" />
            <Progress value={route.vehicle.fuel} className="h-2 flex-1 bg-[#252525]" />
            <span className="text-xs text-[#888]">{route.vehicle.fuel}%</span>
          </div>
        </div>
      </div>

      {/* Driver Info */}
      <div className="mb-4 pb-4 border-b border-[#1f1f1f]">
        <h4 className="text-sm font-medium text-white mb-3">司机信息</h4>
        <div className="p-3 rounded-lg bg-[#1a1a1a]">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                {route.driver.name[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm font-medium text-white">{route.driver.name}</p>
              <div className="flex items-center gap-2 text-xs text-[#666]">
                <Phone className="w-3 h-3" />
                <span>{route.driver.phone}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="font-medium text-white">{route.driver.rating}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stops Timeline */}
      <div>
        <h4 className="text-sm font-medium text-white mb-3">配送站点</h4>
        <div className="space-y-0">
          {route.stops.map((stop, index) => (
            <div key={stop.id} className="flex gap-3">
              {/* Timeline */}
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center",
                    stop.status === "completed" && "bg-primary",
                    stop.status === "current" && "bg-primary/20 border-2 border-primary",
                    stop.status === "pending" && "bg-[#252525]"
                  )}
                >
                  {stop.status === "completed" ? (
                    <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
                  ) : stop.status === "current" ? (
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  ) : (
                    <Circle className="w-3 h-3 text-[#666]" />
                  )}
                </div>
                {index < route.stops.length - 1 && (
                  <div
                    className={cn(
                      "w-0.5 flex-1 my-1",
                      stop.status === "completed" ? "bg-primary" : "bg-[#252525]"
                    )}
                  />
                )}
              </div>

              {/* Stop Info */}
              <div className={cn("pb-4 flex-1", index === route.stops.length - 1 && "pb-0")}>
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={cn(
                      "text-sm font-medium",
                      stop.status === "current" ? "text-primary" : "text-white"
                    )}
                  >
                    {stop.name}
                  </span>
                  <span className="text-xs text-[#666]">{stop.eta}</span>
                </div>
                <p className="text-xs text-[#666] mb-1">{stop.address}</p>
                {stop.packages && (
                  <div className="flex items-center gap-1 text-xs text-[#888]">
                    <Package className="w-3 h-3" />
                    <span>{stop.packages} 件货物</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 pt-4 border-t border-[#1f1f1f] flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 border-[#2a2a2a] bg-[#1a1a1a] text-[#888] hover:bg-[#2a2a2a] hover:text-white"
        >
          <Phone className="w-4 h-4 mr-2" />
          联系司机
        </Button>
        <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
          <Navigation className="w-4 h-4 mr-2" />
          查看导航
        </Button>
      </div>
    </div>
  )
}
