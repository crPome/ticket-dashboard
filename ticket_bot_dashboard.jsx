import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Server, Ticket, MessageCircle, AlertCircle } from "lucide-react";

export default function Dashboard() {
  const [servers, setServers] = useState(0);
  const [totalTickets, setTotalTickets] = useState(0);
  const [openTickets, setOpenTickets] = useState(0);
  const lastSeen = new Date().toLocaleTimeString();

  return (
    <div className="p-8 bg-[#f9f9f9] min-h-screen text-[#1f1f1f]">
      <h1 className="text-3xl font-bold mb-2">Discord Ticket Bot Dashboard</h1>
      <p className="text-sm text-gray-500 mb-6">
        Monitor your Discord support ticket system
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Servers</p>
                <p className="text-2xl font-bold">{servers}</p>
                <p className="text-xs text-gray-500">Discord servers connected</p>
              </div>
              <Server className="w-6 h-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Total Tickets</p>
                <p className="text-2xl font-bold">{totalTickets}</p>
                <p className="text-xs text-gray-500">All time tickets created</p>
              </div>
              <Ticket className="w-6 h-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Open Tickets</p>
                <p className="text-2xl font-bold">{openTickets}</p>
                <p className="text-xs text-gray-500">Currently awaiting response</p>
              </div>
              <MessageCircle className="w-6 h-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Last Seen</p>
                <p className="text-2xl font-bold">{lastSeen}</p>
                <p className="text-xs text-gray-500">Bot last activity</p>
              </div>
              <Clock className="w-6 h-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-white rounded-lg p-6 shadow mb-6">
        <h2 className="text-lg font-semibold mb-2">Recent Tickets</h2>
        <div className="text-center py-10 text-gray-500">
          <Ticket className="mx-auto w-8 h-8 mb-2 text-gray-400" />
          <p className="text-sm font-medium">No tickets found</p>
          <p className="text-xs">Tickets will appear here once created</p>
        </div>
      </div>

      <div className="bg-white rounded-lg p-6 shadow">
        <h2 className="text-lg font-semibold mb-4">Bot Commands</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">User Commands</h3>
            <p className="text-sm mb-1">/ticket - Create a new support ticket</p>
            <p className="text-sm">/tickets - View your tickets</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Admin Commands</h3>
            <p className="text-sm mb-1">/setup-tickets - Setup ticket system</p>
            <p className="text-sm mb-1">/ticket-stats - View statistics</p>
            <p className="text-sm mb-1">/add-admin - Add admin role</p>
            <p className="text-sm">/add-support - Add support role</p>
          </div>
        </div>
      </div>

      <div className="mt-6 text-right">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-100 text-red-600 text-xs">
          <AlertCircle className="w-4 h-4 mr-1" /> Offline
        </span>
      </div>
    </div>
  );
}
