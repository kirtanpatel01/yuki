import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Search } from "lucide-react"

export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <InputGroup className="max-w-xl">
        <InputGroupInput placeholder="Search anime by title..." />
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupAddon align={"inline-end"}>
          
          <InputGroupButton variant={"secondary"}>Search</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
