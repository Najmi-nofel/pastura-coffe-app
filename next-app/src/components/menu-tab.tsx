import MenuTabContent from "./menu-tab-content";
import { Card, CardContent, CardDescription, CardHeader } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

function MenuTab() {
  return (
    <Tabs defaultValue="product">
      <TabsList>
        <TabsTrigger value="product">Product Menu</TabsTrigger>
        <TabsTrigger value="discount">Discount</TabsTrigger>
      </TabsList>

      <TabsContent value="product">
        <MenuTabContent />
      </TabsContent>

      <TabsContent value="discount">
        <Card className="px-4">
          <CardHeader className="text-lg font-medium tracking-tight font-sans">
            Discount Menu List
          </CardHeader>
          <CardDescription>
            Create, Update or Remove discount menu.
          </CardDescription>

          <CardContent>Ini Masih Kosong</CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}

export default MenuTab;
