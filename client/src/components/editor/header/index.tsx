import { Button } from "@/components/ui/button";
import { useEditorPage } from "@/store";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { Check, Eye, Pencil, Save, Star } from "lucide-react";

function Header() {
  const { isEditing, setIsEditing,name,setName } = useEditorPage();

  return (
    <div className=" flex p-4 justify-between bg-gradient-to-r from-blue-400 by-blue-600 to-blue-800 items-center gap-4">
      <div className="flex gap-2 items-center">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="flex items-center gap-2 rounded-xl border-gray-300 hover:border-gray-400 transition-colors"
            >
              {isEditing ? <Pencil size={16} /> : <Eye size={16} />}
              <span className="font-medium">
                {isEditing ? "Editing" : "Viewing"}
              </span>
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="start"
            className="bg-white shadow-lg rounded-xl p-2 w-40 z-10"
          >
            <DropdownMenuItem
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-gray-100 cursor-pointer"
            >
              <Pencil size={16} />
              <span>Editing</span>
              {isEditing && (
                <Check size={14} className="ml-auto text-green-600" />
              )}
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => setIsEditing(false)}
              className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-gray-100 cursor-pointer"
            >
              <Eye size={16} />
              <span>Viewing</span>
              {!isEditing && (
                <Check size={14} className="ml-auto text-green-600" />
              )}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div title="Save" className=" text-white ">
          <Save size={20} />
        </div>
      </div>

      <input
        type="text"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        placeholder="Untitled Design"
        className=" border-white rounded-lg text-white border-2 px-2 py-1 w-sm outline-none"
      />
      <Button variant={"secondary"}>
        <Star size={"20"} className="text-yellow-300" />
        Upgrade Your Plan
      </Button>
    </div>
  );
}

export default Header;
