import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Pill, Clock, Calendar, Info } from 'lucide-react';

interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
}

interface PrescriptionData {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  medications: Medication[];
}

interface PrescriptionTableProps {
  data: PrescriptionData | null;
  loading: boolean;
}

/**
 * PrescriptionTable Component
 * Displays prescription details in a structured table format
 * Includes loading states and medication information
 */
export function PrescriptionTable({ data, loading }: PrescriptionTableProps) {
  if (loading) {
    return (
      <div className="space-y-4">
        {/* Header skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <Card>
            <CardContent className="p-4">
              <Skeleton className="h-4 w-20 mb-2" />
              <Skeleton className="h-6 w-32" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <Skeleton className="h-4 w-20 mb-2" />
              <Skeleton className="h-6 w-32" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <Skeleton className="h-4 w-20 mb-2" />
              <Skeleton className="h-6 w-32" />
            </CardContent>
          </Card>
        </div>
        
        {/* Table skeleton */}
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead><Skeleton className="h-4 w-24" /></TableHead>
                <TableHead><Skeleton className="h-4 w-16" /></TableHead>
                <TableHead><Skeleton className="h-4 w-20" /></TableHead>
                <TableHead><Skeleton className="h-4 w-16" /></TableHead>
                <TableHead><Skeleton className="h-4 w-24" /></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Array.from({ length: 3 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        <div className="text-center space-y-2">
          <Pill className="w-8 h-8 mx-auto opacity-50" />
          <p>No prescription data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 h-full overflow-auto custom-scrollbar">
      {/* Prescription Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Info className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Patient</span>
            </div>
            <p className="font-semibold">{data.patientName}</p>
          </CardContent>
        </Card>
        
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Info className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Doctor</span>
            </div>
            <p className="font-semibold">{data.doctorName}</p>
          </CardContent>
        </Card>
        
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Date</span>
            </div>
            <p className="font-semibold">{new Date(data.date).toLocaleDateString()}</p>
          </CardContent>
        </Card>
      </div>

      {/* Medications Table */}
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold">
                <div className="flex items-center gap-2">
                  <Pill className="w-4 h-4" />
                  Medicine Name
                </div>
              </TableHead>
              <TableHead className="font-semibold">Dosage</TableHead>
              <TableHead className="font-semibold">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Frequency
                </div>
              </TableHead>
              <TableHead className="font-semibold">Duration</TableHead>
              <TableHead className="font-semibold">Instructions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.medications.map((medication, index) => (
              <TableRow key={index} className="hover:bg-muted/30">
                <TableCell className="font-medium">{medication.name}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                    {medication.dosage}
                  </Badge>
                </TableCell>
                <TableCell>{medication.frequency}</TableCell>
                <TableCell>
                  <Badge variant="secondary">
                    {medication.duration}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground max-w-xs">
                  {medication.instructions || 'As directed'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      {/* Additional Information */}
      <Card className="border-border/50 bg-muted/20">
        <CardContent className="p-4">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-primary mt-0.5" />
            <div>
              <p className="font-medium text-sm mb-1">Important Notes</p>
              <p className="text-sm text-muted-foreground">
                Please follow the prescribed dosages and timing. Contact your healthcare provider if you experience any adverse effects or have questions about your medication.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}