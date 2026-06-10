// "use client";

// import { Lead } from "../types/lead.types";
// import LeadActivityFeed from "./LeadActivityFeed";
// import LeadOwnerBadge from "./LeadOwnerBadge";
// import LeadTimeline from "./LeadTimeLine";
// import LeadNotes from "./LeadNotes";
// import LeadTags from "./LeadTags";

// interface Props {
//   lead: Lead | null;
//   open: boolean;
//   onClose: () => void;
// }

// export default function LeadDetailsDrawer({
//   lead,
//   open,
//   onClose,
// }: Props) {
//   if (!open || !lead) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex justify-end">
//       <div
//         className="absolute inset-0 bg-black/40"
//         onClick={onClose}
//       />

//       <div className="relative h-full w-125 bg-white shadow-xl">
//         <div className="border-b p-6">
//           <h2 className="text-xl font-semibold">
//             {lead.name}
//           </h2>

//           <p className="text-gray-500">
//             {lead.phone}
//           </p>
//         </div>

//         <div className="space-y-6 p-6">
//           <div>
//             <p className="text-sm text-gray-500">
//               Department
//             </p>

//             <p>{lead.department}</p>
//           </div>

//           <div>
//             <p className="text-sm text-gray-500">
//               Source
//             </p>

//             <p>{lead.source}</p>
//           </div>

//           <LeadTimeline />
//           <LeadOwnerBadge owner={lead?.owner} />

// <LeadActivityFeed />

// <LeadNotes />

// <LeadTags />
//         </div>
//       </div>
//     </div>
//   );
// }"use client";

import { Lead } from "../types/lead.types";
import LeadActivityFeed from "./LeadActivityFeed";
import LeadOwnerBadge from "./LeadOwnerBadge";
import LeadTimeline from "./LeadTimeLine";
import LeadNotes from "./LeadNotes";
import LeadTags from "./LeadTags";

interface Props {
  lead: Lead | null;
  open: boolean;
  onClose: () => void;
  onUpdate: (id: string, data: Partial<Lead>) => void;
}

export default function LeadDetailsDrawer({
  lead,
  open,
  onClose,
  onUpdate,
}: Props) {
  if (!open || !lead) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      <div className="relative h-full w-125 overflow-y-auto bg-white shadow-xl">
        <div className="border-b p-6">
          <h2 className="text-xl font-semibold">{lead.name}</h2>
          <p className="text-gray-500">{lead.phone}</p>
        </div>

        <div className="space-y-6 p-6">
          <div>
            <p className="text-sm text-gray-500">Department</p>
            <p>{lead.department}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Source</p>
            <p>{lead.source}</p>
          </div>

          <LeadTimeline />
          <LeadOwnerBadge owner={lead.owner} />
          <LeadActivityFeed />
          <LeadNotes />
          <LeadTags />
        </div>
      </div>
    </div>
  );
}