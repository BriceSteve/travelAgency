import { describe, it, expect } from "vitest";
import { UseIncrement } from "../src/components/Hooks/useIncrement";
import { renderHook } from "@testing-library/react";

describe('useIncrement', () => {
    it('should use default value', () =>{
        const {result} =  renderHook(() => UseIncrement({base:5}))
        expect(result.current.count).toBe(5)
    })
})