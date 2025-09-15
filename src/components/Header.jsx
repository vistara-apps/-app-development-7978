import { ConnectButton } from '@rainbow-me/rainbowkit';
import { FileText } from "lucide-react"

export function Header() {
  return (
    <header className="bg-surface border-b border-slate-200 sticky top-0 z-40">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <FileText className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-bold text-slate-900">CVSpark</h1>
          </div>
          <ConnectButton />
        </div>
      </div>
    </header>
  )
}