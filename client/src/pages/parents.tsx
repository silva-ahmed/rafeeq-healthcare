import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, FileText, ChevronRight, User, Settings, Bell } from "lucide-react";

export default function Parents() {
  return (
    <div className="container mx-auto px-4 py-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-3xl">Parent Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Sarah</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="icon" className="rounded-full">
            <Bell className="w-5 h-5 text-muted-foreground" />
          </Button>
          <Button variant="outline" size="icon" className="rounded-full">
            <Settings className="w-5 h-5 text-muted-foreground" />
          </Button>
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold border-2 border-white shadow-sm">
            SJ
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[2fr_1fr] gap-8">
        <div className="space-y-8">
          {/* Upcoming Appointments */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-xl">Upcoming Appointments</h2>
              <Button variant="link" className="text-primary">View Calendar</Button>
            </div>
            
            <Card className="border-none shadow-md bg-white overflow-hidden">
              <CardContent className="p-0">
                <div className="p-6 border-b hover:bg-gray-50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-center bg-blue-50 p-3 rounded-xl min-w-[70px]">
                      <span className="text-xs font-bold text-blue-600 uppercase">Feb</span>
                      <span className="text-2xl font-bold text-blue-900">24</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-lg group-hover:text-primary transition-colors">Dr. Sarah Chen</h3>
                          <p className="text-muted-foreground">General Checkup • Leo</p>
                        </div>
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Confirmed</span>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" /> 10:00 AM
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" /> In-person
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-300" />
                  </div>
                </div>

                <div className="p-6 hover:bg-gray-50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-center bg-purple-50 p-3 rounded-xl min-w-[70px]">
                      <span className="text-xs font-bold text-purple-600 uppercase">Mar</span>
                      <span className="text-2xl font-bold text-purple-900">02</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-lg group-hover:text-primary transition-colors">Dr. Emily Hayes</h3>
                          <p className="text-muted-foreground">Speech Therapy • Mia</p>
                        </div>
                        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">Pending</span>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" /> 02:30 PM
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" /> Virtual
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-300" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Child Profiles */}
          <section>
             <h2 className="font-display font-semibold text-xl mb-4">My Children</h2>
             <div className="grid md:grid-cols-2 gap-4">
                <Card className="border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer bg-gradient-to-br from-blue-50 to-white">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-blue-200 border-4 border-white shadow-sm flex items-center justify-center text-2xl">
                      🦁
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Leo</h3>
                      <p className="text-sm text-muted-foreground">5 years old</p>
                      <div className="flex gap-2 mt-2">
                         <span className="text-[10px] bg-white border px-2 py-0.5 rounded-full text-muted-foreground">Asthma</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer bg-gradient-to-br from-pink-50 to-white">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-pink-200 border-4 border-white shadow-sm flex items-center justify-center text-2xl">
                      🐰
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Mia</h3>
                      <p className="text-sm text-muted-foreground">3 years old</p>
                      <div className="flex gap-2 mt-2">
                         <span className="text-[10px] bg-white border px-2 py-0.5 rounded-full text-muted-foreground">Dairy Allergy</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
             </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="bg-primary/5 border-none shadow-none">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start text-left bg-white text-foreground hover:bg-gray-50 border shadow-sm" variant="outline">
                <Calendar className="w-4 h-4 mr-2 text-primary" /> Book Appointment
              </Button>
              <Button className="w-full justify-start text-left bg-white text-foreground hover:bg-gray-50 border shadow-sm" variant="outline">
                <FileText className="w-4 h-4 mr-2 text-primary" /> View Medical Records
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-white">
            <CardHeader>
              <CardTitle className="text-lg">Recent Documents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="font-medium truncate">Vaccination Record - Leo</p>
                  <p className="text-xs text-muted-foreground">Added 2 days ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="font-medium truncate">Lab Results - Mia</p>
                  <p className="text-xs text-muted-foreground">Added 1 week ago</p>
                </div>
              </div>
              <Button variant="ghost" className="w-full text-xs text-muted-foreground">View All Documents</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}