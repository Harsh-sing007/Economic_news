"use client"

import { useState } from "react"
import { Search, Menu, TrendingUp, TrendingDown, Clock, User, Bell, Globe } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function EconomicNewsWebsite() {
  const [searchQuery, setSearchQuery] = useState("")

  const marketData = [
    { symbol: "S&P 500", price: "4,567.89", change: "+23.45", changePercent: "+0.52%", isUp: true },
    { symbol: "NASDAQ", price: "14,234.56", change: "-45.67", changePercent: "-0.32%", isUp: false },
    { symbol: "DOW", price: "34,567.12", change: "+123.45", changePercent: "+0.36%", isUp: true },
    { symbol: "USD/EUR", price: "0.8456", change: "+0.0023", changePercent: "+0.27%", isUp: true },
    { symbol: "GOLD", price: "$2,034.56", change: "-12.34", changePercent: "-0.60%", isUp: false },
    { symbol: "OIL", price: "$78.45", change: "+1.23", changePercent: "+1.59%", isUp: true },
  ]

  const breakingNews = [
    {
      id: 1,
      title: "Federal Reserve Announces Interest Rate Decision",
      summary: "The Fed maintains rates at 5.25-5.50% amid inflation concerns and economic uncertainty.",
      time: "2 minutes ago",
      category: "Monetary Policy",
      image: "/federal-reserve-building.png"
    },
    {
      id: 2,
      title: "Tech Stocks Rally on AI Investment Surge",
      summary: "Major technology companies see significant gains following increased AI infrastructure spending.",
      time: "15 minutes ago",
      category: "Markets",
      image: "/stock-market-tech.png"
    },
    {
      id: 3,
      title: "Global Supply Chain Disruptions Continue",
      summary: "Shipping delays and port congestion affect international trade and commodity prices.",
      time: "32 minutes ago",
      category: "Trade",
      image: "/placeholder-88ex6.png"
    }
  ]

  const newsArticles = [
    {
      id: 4,
      title: "Inflation Data Shows Mixed Signals for Economic Recovery",
      summary: "Consumer prices rise 3.2% year-over-year, slightly below expectations but core inflation remains elevated.",
      time: "1 hour ago",
      category: "Economy",
      author: "Sarah Johnson",
      image: "/inflation-economic-charts.png"
    },
    {
      id: 5,
      title: "Cryptocurrency Market Volatility Continues",
      summary: "Bitcoin and major altcoins experience significant price swings amid regulatory uncertainty.",
      time: "2 hours ago",
      category: "Crypto",
      author: "Michael Chen",
      image: "/bitcoin-trading-screen.png"
    },
    {
      id: 6,
      title: "Housing Market Shows Signs of Cooling",
      summary: "Home sales decline 5.3% month-over-month as mortgage rates reach multi-year highs.",
      time: "3 hours ago",
      category: "Real Estate",
      author: "Emily Rodriguez",
      image: "/housing-market-homes.png"
    },
    {
      id: 7,
      title: "Energy Sector Outlook Remains Positive",
      summary: "Oil and gas companies report strong quarterly earnings despite geopolitical tensions.",
      time: "4 hours ago",
      category: "Energy",
      author: "David Thompson",
      image: "/oil-gas-industrial.png"
    },
    {
      id: 8,
      title: "Labor Market Resilience Surprises Economists",
      summary: "Unemployment rate drops to 3.7% as job creation exceeds forecasts across multiple sectors.",
      time: "5 hours ago",
      category: "Employment",
      author: "Lisa Wang",
      image: "/employment-labor-market.png"
    },
    {
      id: 9,
      title: "International Trade Tensions Escalate",
      summary: "New tariff proposals could impact global supply chains and consumer prices.",
      time: "6 hours ago",
      category: "Trade",
      author: "Robert Kim",
      image: "/placeholder-q0tfz.png"
    }
  ]

  const trendingTopics = [
    "Federal Reserve Policy",
    "AI Investment Boom",
    "Inflation Outlook",
    "Housing Market Trends",
    "Cryptocurrency Regulation",
    "Energy Transition",
    "Supply Chain Issues",
    "Labor Shortage"
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                <span className="text-2xl font-bold text-gray-900">EconoNews</span>
              </div>
              <nav className="hidden md:flex space-x-6">
                <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Markets</a>
                <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Economy</a>
                <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Politics</a>
                <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Technology</a>
                <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Global</a>
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="search"
                  placeholder="Search news..."
                  className="pl-10 w-64"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuItem>Sign Out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Market Ticker */}
      <div className="bg-gray-900 text-white py-2 overflow-hidden">
        <div className="flex animate-scroll space-x-8">
          {marketData.map((item, index) => (
            <div key={index} className="flex items-center space-x-2 whitespace-nowrap">
              <span className="font-medium">{item.symbol}</span>
              <span>{item.price}</span>
              <span className={`flex items-center ${item.isUp ? 'text-green-400' : 'text-red-400'}`}>
                {item.isUp ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                {item.change} ({item.changePercent})
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Breaking News */}
            <section className="mb-8">
              <div className="flex items-center space-x-2 mb-4">
                <Badge variant="destructive" className="animate-pulse">LIVE</Badge>
                <h2 className="text-2xl font-bold">Breaking News</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {breakingNews.map((article) => (
                  <Card key={article.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="aspect-video relative overflow-hidden rounded-t-lg">
                      <img 
                        src={article.image || "/placeholder.svg"} 
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-2 left-2">{article.category}</Badge>
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg line-clamp-2">{article.title}</CardTitle>
                      <CardDescription className="line-clamp-2">{article.summary}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="h-4 w-4 mr-1" />
                        {article.time}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* News Sections */}
            <section>
              <Tabs defaultValue="all" className="w-full">
                <TabsList className="grid w-full grid-cols-6">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="markets">Markets</TabsTrigger>
                  <TabsTrigger value="economy">Economy</TabsTrigger>
                  <TabsTrigger value="crypto">Crypto</TabsTrigger>
                  <TabsTrigger value="energy">Energy</TabsTrigger>
                  <TabsTrigger value="trade">Trade</TabsTrigger>
                </TabsList>
                
                <TabsContent value="all" className="mt-6">
                  <div className="space-y-6">
                    {newsArticles.map((article) => (
                      <Card key={article.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                        <div className="flex flex-col sm:flex-row">
                          <div className="sm:w-1/3">
                            <img 
                              src={article.image || "/placeholder.svg"} 
                              alt={article.title}
                              className="w-full h-48 sm:h-full object-cover rounded-t-lg sm:rounded-l-lg sm:rounded-t-none"
                            />
                          </div>
                          <div className="sm:w-2/3 p-6">
                            <div className="flex items-center space-x-2 mb-2">
                              <Badge variant="outline">{article.category}</Badge>
                              <span className="text-sm text-gray-500">by {article.author}</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2 line-clamp-2">{article.title}</h3>
                            <p className="text-gray-600 mb-4 line-clamp-3">{article.summary}</p>
                            <div className="flex items-center text-sm text-gray-500">
                              <Clock className="h-4 w-4 mr-1" />
                              {article.time}
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
                
                {/* Other tab contents would filter the articles by category */}
                <TabsContent value="markets" className="mt-6">
                  <div className="space-y-6">
                    {newsArticles.filter(article => article.category === "Markets").map((article) => (
                      <Card key={article.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                        <div className="flex flex-col sm:flex-row">
                          <div className="sm:w-1/3">
                            <img 
                              src={article.image || "/placeholder.svg"} 
                              alt={article.title}
                              className="w-full h-48 sm:h-full object-cover rounded-t-lg sm:rounded-l-lg sm:rounded-t-none"
                            />
                          </div>
                          <div className="sm:w-2/3 p-6">
                            <div className="flex items-center space-x-2 mb-2">
                              <Badge variant="outline">{article.category}</Badge>
                              <span className="text-sm text-gray-500">by {article.author}</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2 line-clamp-2">{article.title}</h3>
                            <p className="text-gray-600 mb-4 line-clamp-3">{article.summary}</p>
                            <div className="flex items-center text-sm text-gray-500">
                              <Clock className="h-4 w-4 mr-1" />
                              {article.time}
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Market Overview */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Market Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {marketData.slice(0, 4).map((item, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <div>
                      <div className="font-medium text-sm">{item.symbol}</div>
                      <div className="text-lg font-bold">{item.price}</div>
                    </div>
                    <div className={`text-right ${item.isUp ? 'text-green-600' : 'text-red-600'}`}>
                      <div className="flex items-center text-sm">
                        {item.isUp ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                        {item.changePercent}
                      </div>
                      <div className="text-sm">{item.change}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Trending Topics */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Trending Topics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {trendingTopics.map((topic, index) => (
                    <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded cursor-pointer">
                      <span className="text-sm">{topic}</span>
                      <Badge variant="secondary" className="text-xs">{Math.floor(Math.random() * 100) + 1}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card>
              <CardHeader>
                <CardTitle>Stay Updated</CardTitle>
                <CardDescription>Get the latest economic news delivered to your inbox</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Enter your email" type="email" />
                <Button className="w-full">Subscribe</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="h-6 w-6" />
                <span className="text-xl font-bold">EconoNews</span>
              </div>
              <p className="text-gray-400">Your trusted source for real-time economic news and market analysis.</p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Sections</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Markets</a></li>
                <li><a href="#" className="hover:text-white">Economy</a></li>
                <li><a href="#" className="hover:text-white">Politics</a></li>
                <li><a href="#" className="hover:text-white">Technology</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Privacy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <Button variant="ghost" size="icon">
                  <Globe className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Globe className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Globe className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 EconoNews. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
