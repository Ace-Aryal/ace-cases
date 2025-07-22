import { Loader2 } from "lucide-react";
import React from "react";

function Loading() {
  return (
    <div className="w-full flex-1 h-full grid place-items-center">
      <div className="flex flex-col items-center space-y-2">
        <p>
          <Loader2 className="w-4 h-4 animate-spin mr-1.5" /> Loading...
        </p>
        <Loader2 className="h-4 w-4 animate-spin" />
      </div>
    </div>
  );
}

export default Loading;
