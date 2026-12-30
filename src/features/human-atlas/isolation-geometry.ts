import type {Part,SystemId} from './anatomy';

export function isPartVisible(
 part:Part,
 visibleSystems:ReadonlySet<SystemId>,
 selectedIds:ReadonlySet<string>,
 isolate:boolean,
):boolean{
 return isolate?selectedIds.has(part.id):visibleSystems.has(part.system)||selectedIds.has(part.id);
}

export function getVisibleParts(
 parts:readonly Part[],
 visibleSystems:readonly SystemId[],
 selectedIds:readonly string[],
 isolate:boolean,
):Part[]{
 const selected=new Set(selectedIds);
 const visible=new Set(visibleSystems);
 return parts.filter(part=>isPartVisible(part,visible,selected,isolate));
}
