/**
 * A small showcase composing a cross-section of Lumen UI components.
 *
 * This file is for reference and is NOT part of the published package. It is
 * type-checked against the library source (see `tsconfig.examples.json`) to
 * guarantee the public API composes the way the docs describe.
 *
 * In a real app you'd import from the package instead:
 *   import { Button, Card, ... } from "lumen-ui";
 *   import "lumen-ui/styles.css";
 */
import * as React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Label,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Skeleton,
  Spinner,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  ThemeProvider,
  Toaster,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  useTheme,
  useToast,
} from "../src";

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      Toggle theme
    </Button>
  );
}

export function Showcase() {
  const { toast } = useToast();
  const [progress, setProgress] = React.useState(40);

  return (
    <ThemeProvider defaultTheme="system">
      <TooltipProvider>
        <main className="mx-auto max-w-2xl space-y-8 p-8">
          <header className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src="https://example.com/avatar.png" alt="User" />
                <AvatarFallback>LU</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-xl font-semibold">Lumen UI</h1>
                <Badge variant="secondary">v0.1.0</Badge>
              </div>
            </div>
            <ThemeToggle />
          </header>

          <Separator />

          <Card>
            <CardHeader>
              <CardTitle>Account</CardTitle>
              <CardDescription>Update your profile details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Ada Lovelace" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea id="bio" placeholder="Tell us about yourself" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select>
                  <SelectTrigger id="role">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="editor">Editor</SelectItem>
                    <SelectItem value="viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Accept terms</Label>
              </div>
              <RadioGroup defaultValue="weekly">
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="daily" id="daily" />
                  <Label htmlFor="daily">Daily</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="weekly" id="weekly" />
                  <Label htmlFor="weekly">Weekly</Label>
                </div>
              </RadioGroup>
              <div className="flex items-center gap-2">
                <Switch id="notify" />
                <Label htmlFor="notify">Email notifications</Label>
              </div>
            </CardContent>
            <CardFooter className="gap-2">
              <Button
                onClick={() =>
                  toast({ title: "Saved", description: "Profile updated." })
                }
              >
                Save
              </Button>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost">Help</Button>
                </TooltipTrigger>
                <TooltipContent>We'll never share your details.</TooltipContent>
              </Tooltip>
            </CardFooter>
          </Card>

          <Alert>
            <AlertTitle>Heads up</AlertTitle>
            <AlertDescription>This is an informational alert.</AlertDescription>
          </Alert>

          <Progress value={progress} />
          <Button size="sm" onClick={() => setProgress((p) => (p + 10) % 110)}>
            Advance
          </Button>

          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">Overview content.</TabsContent>
            <TabsContent value="activity">Activity content.</TabsContent>
          </Tabs>

          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>Yes — it uses Radix primitives.</AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="flex items-center gap-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Open dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Confirm</DialogTitle>
                  <DialogDescription>Are you sure?</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button>Confirm</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">Menu</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Edit</DropdownMenuItem>
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Spinner size="sm" />
          </div>

          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>

          <Toaster />
        </main>
      </TooltipProvider>
    </ThemeProvider>
  );
}
