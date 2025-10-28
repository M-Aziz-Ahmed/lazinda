import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import StatusBadge from "./StatusBadge";
import ProgressBar from "./ProgressBar";
import Link from "next/link";

const SrdTable = ({ srds }) => {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>SRD No.</TableHead>
            <TableHead>Created Date</TableHead>
            <TableHead>VMD Status</TableHead>
            <TableHead>CAD Status</TableHead>
            <TableHead>Commercial Status</TableHead>
            <TableHead>MMC Status</TableHead>
            <TableHead>Progress</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {srds.map((srd) => (
            <TableRow key={srd._id}>
              <TableCell className="font-medium">{srd.srdNumber}</TableCell>
              <TableCell>{new Date(srd.createdAt).toLocaleDateString()}</TableCell>
              <TableCell>
                <StatusBadge status={srd.status.VMD} />
              </TableCell>
              <TableCell>
                <StatusBadge status={srd.status.CAD} />
              </TableCell>
              <TableCell>
                <StatusBadge status={srd.status.Commercial} />
              </TableCell>
              <TableCell>
                <StatusBadge status={srd.status.MMC} />
              </TableCell>
              <TableCell>
                <ProgressBar progress={srd.progress} />
              </TableCell>
              <TableCell>
                <Link href={`/srd/${srd._id}`} className="text-blue-600 hover:underline">
                  View Details
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default SrdTable;