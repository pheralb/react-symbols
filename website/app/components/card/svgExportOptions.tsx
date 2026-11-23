import { useState, type FC, type SVGProps } from "react";

import { appConfig } from "@/config";

import axios from "axios";
import { toast } from "@pheralb/toast";
import {
  CloudDownloadIcon,
  EllipsisIcon,
  LoaderIcon,
  XIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/ui/dropdown-menu";
import { buttonVariants } from "@/ui/button";

import { SVG } from "@/ui/icons/svg";
import { React } from "@/ui/icons/react";

import { clipboard } from "@/utils";
import { downloadFile } from "@/utils/svgExport";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/ui/tooltip";

interface DownloadSVGProps {
  itemName: string;
  iconSize: number;
  ItemIcon: FC<SVGProps<SVGSVGElement>>;
}

const SvgExportOptions = ({
  itemName,
  iconSize,
  ItemIcon,
}: DownloadSVGProps) => {
  const [isOpen, setOpen] = useState<boolean>(false);
  const [isLoading, setLoading] = useState<boolean>(false);

  const runAction = async (action: () => Promise<void>, error: string) => {
    setLoading(true);
    try {
      await action();
    } catch (err) {
      console.error("⚠️ Error exporting icon: ", err);
      toast.error({ text: error });
    } finally {
      setLoading(false);
    }
  };

  const getSvg = async () => {
    const { renderToStaticMarkup } = await import("react-dom/server");
    return renderToStaticMarkup(<ItemIcon />);
  };

  const handleDownloadAsSvg = () =>
    runAction(async () => {
      downloadFile(`${itemName}.svg`, await getSvg());
      toast.success({
        text: "Downloaded SVG icon",
        icon: <ItemIcon width={24} height={24} />,
      });
    }, "Failed to download SVG icon");

  const handleCopyAsSvg = () =>
    runAction(async () => {
      await clipboard(await getSvg());
      toast.success({
        text: "Copied as SVG icon to clipboard",
        icon: <ItemIcon width={24} height={24} />,
      });
    }, "Failed to copy as SVG icon to clipboard");

  const handleCopyReactComponent = () =>
    runAction(async () => {
      const response = await axios.get<string>(
        `${appConfig.registryUrl}sources/${itemName}.tsx`,
        { responseType: "text" },
      );
      await clipboard(response.data.replace(/\r\n/g, "\n"));
      toast.success({
        text: "Copied React component to clipboard",
        icon: <ItemIcon width={24} height={24} />,
      });
    }, "Failed to copy React component to clipboard");

  return (
    <DropdownMenu open={isOpen} onOpenChange={setOpen}>
      <Tooltip>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger
            title="More options"
            disabled={isLoading}
            className={buttonVariants({
              variant: "ghost",
              size: "icon",
            })}
          >
            {isLoading ? (
              <LoaderIcon size={iconSize} className="animate-spin" />
            ) : isOpen ? (
              <XIcon size={iconSize} />
            ) : (
              <EllipsisIcon size={iconSize} />
            )}
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <TooltipContent side="bottom" sideOffset={4}>
          <p>More options</p>
        </TooltipContent>
      </Tooltip>
      <DropdownMenuContent sideOffset={3}>
        <DropdownMenuItem onClick={handleCopyReactComponent}>
          <React width={16} height={16} />
          <span>Copy React Component</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleCopyAsSvg}>
          <SVG width={16} height={16} />
          <span>Copy as SVG</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleDownloadAsSvg}>
          <CloudDownloadIcon size={16} />
          <span>Download as SVG</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default SvgExportOptions;
