import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MapPin, Phone, Mail, Trophy, Calendar, Star, Plus, Edit } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-4 rtl:space-x-reverse">
            <Image src="/images/logo.png" alt="زاجل المغرب" width={120} height={40} className="h-10 w-auto" />
          </Link>
          <Button variant="outline" size="sm">
            <Edit className="h-4 w-4 ml-2" />
            تعديل الملف الشخصي
          </Button>
        </div>
      </header>

      <div className="container py-8">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <Avatar className="h-24 w-24">
                <AvatarImage src="/moroccan-pigeon-breeder.jpg" />
                <AvatarFallback className="text-2xl">أح</AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold">أحمد المغربي</h1>
                  <Badge variant="secondary" className="bg-accent text-accent-foreground">
                    <Trophy className="h-3 w-3 ml-1" />
                    مربي بطل
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    الرباط، المغرب
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="h-4 w-4" />
                    0612345678
                  </div>
                  <div className="flex items-center gap-1">
                    <Mail className="h-4 w-4" />
                    ahmed@example.com
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    عضو منذ 2020
                  </div>
                </div>

                <p className="text-foreground">
                  مربي حمام زاجل محترف مع خبرة 15 سنة في التربية والسباقات. حاصل على عدة جوائز في البطولات المحلية
                  والوطنية.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Tabs */}
        <Tabs defaultValue="pigeons" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="pigeons">حمامي</TabsTrigger>
            <TabsTrigger value="achievements">الإنجازات</TabsTrigger>
            <TabsTrigger value="activity">النشاط</TabsTrigger>
          </TabsList>

          {/* My Pigeons Tab */}
          <TabsContent value="pigeons" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">حمامي</h2>
              <Button>
                <Plus className="h-4 w-4 ml-2" />
                إضافة حمامة جديدة
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Pigeon Card 1 */}
              <Card>
                <CardHeader className="pb-3">
                  <div className="aspect-square relative mb-3">
                    <Image
                      src="/racing-pigeon.jpg"
                      alt="حمامة زاجلة"
                      fill
                      className="object-cover rounded-md"
                    />
                  </div>
                  <CardTitle className="flex items-center justify-between">
                    البطل الأزرق
                    <Badge variant="outline">ذكر</Badge>
                  </CardTitle>
                  <CardDescription>حمامة زاجلة من سلالة ممتازة</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">العمر:</span>
                      <span>3 سنوات</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">اللون:</span>
                      <span>أزرق</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">السباقات:</span>
                      <span>12 سباق</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">الانتصارات:</span>
                      <span className="text-accent font-medium">8 انتصارات</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full mt-4 bg-transparent">
                    عرض التفاصيل
                  </Button>
                </CardContent>
              </Card>

              {/* Pigeon Card 2 */}
              <Card>
                <CardHeader className="pb-3">
                  <div className="aspect-square relative mb-3">
                    <Image
                      src="/white-racing-pigeon.jpg"
                      alt="حمامة زاجلة"
                      fill
                      className="object-cover rounded-md"
                    />
                  </div>
                  <CardTitle className="flex items-center justify-between">
                    الملكة البيضاء
                    <Badge variant="outline">أنثى</Badge>
                  </CardTitle>
                  <CardDescription>حمامة زاجلة بيضاء سريعة</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">العمر:</span>
                      <span>2 سنة</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">اللون:</span>
                      <span>أبيض</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">السباقات:</span>
                      <span>8 سباقات</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">الانتصارات:</span>
                      <span className="text-accent font-medium">5 انتصارات</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full mt-4 bg-transparent">
                    عرض التفاصيل
                  </Button>
                </CardContent>
              </Card>

              {/* Add New Pigeon Card */}
              <Card className="border-dashed border-2 hover:border-primary/50 transition-colors">
                <CardContent className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                  <Plus className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="font-semibold mb-2">إضافة حمامة جديدة</h3>
                  <p className="text-muted-foreground mb-4">أضف حمامة جديدة إلى مجموعتك</p>
                  <Button>إضافة حمامة</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <h2 className="text-2xl font-bold">الإنجازات والجوائز</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-accent" />
                    بطولة المغرب 2023
                  </CardTitle>
                  <CardDescription>المركز الأول - فئة المسافات الطويلة</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    15 أكتوبر 2023
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-accent" />
                    كأس الرباط 2023
                  </CardTitle>
                  <CardDescription>المركز الثاني - فئة السرعة</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    22 سبتمبر 2023
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-accent" />
                    بطولة الدار البيضاء 2022
                  </CardTitle>
                  <CardDescription>المركز الأول - فئة الشباب</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    18 نوفمبر 2022
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-accent" />
                    كأس فاس 2022
                  </CardTitle>
                  <CardDescription>المركز الثالث - فئة المسافات المتوسطة</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />5 أكتوبر 2022
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity" className="space-y-6">
            <h2 className="text-2xl font-bold">النشاط الأخير</h2>

            <div className="space-y-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-2 w-2 bg-primary rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="font-medium">أضاف حمامة جديدة "النسر الذهبي"</p>
                      <p className="text-sm text-muted-foreground">منذ 3 أيام</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-2 w-2 bg-accent rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="font-medium">فاز بالمركز الأول في سباق الرباط</p>
                      <p className="text-sm text-muted-foreground">منذ أسبوع</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-2 w-2 bg-primary rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="font-medium">شارك في مناقشة "أفضل أنواع الأعلاف"</p>
                      <p className="text-sm text-muted-foreground">منذ أسبوعين</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
